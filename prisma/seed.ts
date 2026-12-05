import bcrypt from "bcryptjs";
import { JOB_TYPE } from "../src/lib/constants";
import { journalPosts } from "../src/lib/journal";
import { parseFiledLines } from "../src/lib/lines";
import { prisma } from "../src/lib/db";
import { fileShelf } from "../src/lib/shelf";
import { DESERT_SPINE, DESERT_TAG, RIVER_ORDER, RIVER_SPINES, RIVER_TAG, SAMPLE_SPINES } from "../src/lib/sample";
import { PERMISSIONS, STAFF_EXCLUDED, USER_PERMISSIONS } from "../src/lib/permissions";

async function main() {
  await prisma.job.deleteMany();
  await prisma.shelfFiling.deleteMany();
  await prisma.pick.deleteMany();
  await prisma.spine.deleteMany();
  await prisma.notice.deleteMany();
  await prisma.auditLog.deleteMany();
  await prisma.contactMessage.deleteMany();
  await prisma.blogPost.deleteMany();
  await prisma.testimonial.deleteMany();
  await prisma.pricingPlan.deleteMany();
  await prisma.setting.deleteMany();
  await prisma.user.deleteMany();
  await prisma.rolePermission.deleteMany();
  await prisma.permission.deleteMany();
  await prisma.role.deleteMany();

  await prisma.permission.createMany({
    data: PERMISSIONS.map((permission) => ({
      key: permission.key,
      name: permission.name,
      description: permission.description,
    })),
  });
  const permissions = await prisma.permission.findMany();
  const byKey = new Map(permissions.map((permission) => [permission.key, permission.id]));
  const excluded = new Set<string>(STAFF_EXCLUDED);

  const adminRole = await prisma.role.create({
    data: {
      name: "ADMIN",
      description: "Full install control, including roles and account deletion.",
      permissions: { create: permissions.map((permission) => ({ permissionId: permission.id })) },
    },
  });
  const staffRole = await prisma.role.create({
    data: {
      name: "STAFF",
      description: "Store spines, edit the journal, and run SHELF. Cannot edit roles or delete users.",
      permissions: {
        create: permissions
          .filter((permission) => !excluded.has(permission.key))
          .map((permission) => ({ permissionId: permission.id })),
      },
    },
  });
  const userRole = await prisma.role.create({
    data: {
      name: "USER",
      description: "A member card that reads the catalog and picks one tag at a time.",
      permissions: {
        create: USER_PERMISSIONS.map((key) => ({ permissionId: byKey.get(key) || "" })),
      },
    },
  });

  const admin = await prisma.user.create({
    data: {
      name: "Shelf Pick Admin",
      email: "admin@shelfpick.test",
      passwordHash: await bcrypt.hash("Admin12345!", 10),
      roleId: adminRole.id,
      shelfNote: "Keeps the install and the shelfEnabled flag.",
    },
  });
  await prisma.user.create({
    data: {
      name: "Shelf Pick Staff",
      email: "staff@shelfpick.test",
      passwordHash: await bcrypt.hash("Staff12345!", 10),
      roleId: staffRole.id,
      shelfNote: "Stores spines and runs the SHELF job.",
    },
  });
  const member = await prisma.user.create({
    data: {
      name: "Rowan Hale",
      email: "user@shelfpick.test",
      passwordHash: await bcrypt.hash("User12345!", 10),
      roleId: userRole.id,
      shelfNote: "Picks a tag and reads the filed titles.",
      notifyOnFile: true,
    },
  });

  await prisma.setting.createMany({
    data: [
      { key: "companyName", value: "Shelf Pick" },
      { key: "supportEmail", value: "desk@shelfpick.test" },
      { key: "shelfEnabled", value: "true" },
    ],
  });

  await prisma.spine.createMany({
    data: SAMPLE_SPINES.map((spine) => ({ ...spine, storedById: admin.id })),
  });

  const riverCount = await prisma.spine.count({ where: { tag: RIVER_TAG } });
  const desertCount = await prisma.spine.count({ where: { tag: DESERT_TAG } });
  if (riverCount !== 2 || desertCount !== 1) {
    throw new Error(`Expected 2 rivers spines and 1 deserts spine, got ${riverCount} and ${desertCount}.`);
  }

  const riverPick = await prisma.pick.create({ data: { userId: member.id, tag: RIVER_TAG } });
  const riverResult = await fileShelf(riverPick.id, admin.id);
  const riverFiling = await prisma.shelfFiling.findUnique({ where: { pickId: riverPick.id } });
  if (!riverFiling) throw new Error("The rivers pick did not file.");
  const riverTitles = parseFiledLines(riverFiling.titlesJson).map((line) => line.title);
  if (riverTitles.join("|") !== RIVER_ORDER.join("|")) {
    throw new Error(`Rivers pick returned ${riverTitles.join(", ")} instead of ${RIVER_ORDER.join(", ")}.`);
  }
  if (riverTitles.includes(DESERT_SPINE.title)) {
    throw new Error("The rivers pick returned the desert title.");
  }
  const desertSpine = await prisma.spine.findFirst({ where: { tag: DESERT_TAG } });
  if (!desertSpine || desertSpine.title !== DESERT_SPINE.title) {
    throw new Error("The desert title is missing from the catalog.");
  }
  if (riverTitles.includes(desertSpine.title)) {
    throw new Error("The rivers pick returned the desert title.");
  }
  if (!RIVER_SPINES.every((spine) => riverTitles.includes(spine.title))) {
    throw new Error("The rivers pick did not return both river titles.");
  }

  const desertPick = await prisma.pick.create({ data: { userId: member.id, tag: DESERT_TAG } });
  const desertResult = await fileShelf(desertPick.id, admin.id);
  const desertFiling = await prisma.shelfFiling.findUnique({ where: { pickId: desertPick.id } });
  const desertTitles = desertFiling ? parseFiledLines(desertFiling.titlesJson).map((line) => line.title) : [];
  if (desertTitles.join("|") !== DESERT_SPINE.title) {
    throw new Error(`Deserts pick returned ${desertTitles.join(", ")}.`);
  }
  if (desertTitles.some((title) => RIVER_ORDER.includes(title as (typeof RIVER_ORDER)[number]))) {
    throw new Error("The deserts pick returned a river title.");
  }

  await prisma.job.createMany({
    data: [
      {
        type: JOB_TYPE,
        payload: JSON.stringify({ pickId: riverPick.id }),
        status: "completed",
        attempts: 1,
        result: riverResult,
        createdById: admin.id,
      },
      {
        type: JOB_TYPE,
        payload: JSON.stringify({ pickId: desertPick.id }),
        status: "completed",
        attempts: 1,
        result: desertResult,
        createdById: admin.id,
      },
      {
        type: JOB_TYPE,
        payload: JSON.stringify({ pickId: riverPick.id }),
        status: "pending",
        createdById: admin.id,
      },
    ],
  });

  await prisma.blogPost.createMany({
    data: journalPosts.map((post) => ({ ...post, published: true })),
  });

  await prisma.testimonial.createMany({
    data: [
      {
        name: "Rowan Hale",
        role: "Member card",
        quote: "I picked rivers and received Millrace Letters, then The Ferry Bell of Southbend. Salt Pan Almanac stayed off that list.",
        sortOrder: 1,
      },
      {
        name: "Ida Fen",
        role: "Member card",
        quote: "The shelf did not offer me a nearby tag. An empty word would have been an empty list, which is what I wanted.",
        sortOrder: 2,
      },
      {
        name: "Petra Lang",
        role: "Staff clerk",
        quote: "I store one word on the spine. I cannot delete a member, and the role page does not pretend that I can.",
        sortOrder: 3,
      },
    ],
  });

  await prisma.pricingPlan.createMany({
    data: [
      {
        name: "Reading card",
        price: "$0",
        period: "This install",
        description: "One member card on this install, with the catalog, exact-tag picks, and a CSV of your filings.",
        features: "Member account\nExact tag picks\nSHELF in title order\nDark and light shelf",
        highlighted: true,
        sortOrder: 1,
      },
      {
        name: "Second card",
        price: "Ask",
        period: "A conversation",
        description: "A conversation about another reader on the same catalog. There is no checkout on this site.",
        features: "Same tag rule\nNo card form\nWrite from the contact page\nStaff still cannot delete users",
        highlighted: false,
        sortOrder: 2,
      },
      {
        name: "Branch shelf",
        price: "Local",
        period: "Separate install",
        description: "A second room that keeps its own Shelf Pick database and its own shelfEnabled flag.",
        features: "Own SQLite file\nOwn admin\nSame SHELF job\nNo recommendation model",
        highlighted: false,
        sortOrder: 3,
      },
    ],
  });

  await prisma.contactMessage.create({
    data: {
      name: "Branch clerk",
      email: "clerk@example.com",
      subject: "A second tag on one spine",
      message: "We want to know whether one volume can carry two tag words. We do not need a checkout, and we do not want a suggested list.",
    },
  });

  console.log(
    `Seeded Shelf Pick. Rivers pick filed ${riverTitles.join(" then ")}. Desert title ${DESERT_SPINE.title} was not included. shelfEnabled is on.`,
  );
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (error) => {
    console.error(error instanceof Error ? error.message : error);
    await prisma.$disconnect();
    process.exit(1);
  });
