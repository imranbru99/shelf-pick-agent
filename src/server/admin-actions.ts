"use server";

import bcrypt from "bcryptjs";
import { redirect } from "next/navigation";
import { writeAudit } from "@/lib/audit";
import { prisma } from "@/lib/db";
import { fail } from "@/lib/http";
import { enqueueShelf, processDueJobs } from "@/lib/jobs";
import { shelfEnabled } from "@/lib/settings";
import {
  checkedYes,
  parseBounded,
  textValue,
  validateEmail,
  validatePassword,
  validatePersonName,
} from "@/lib/validators";
import { can, requireAbility, requireUser } from "@/server/session";

export async function saveUser(formData: FormData) {
  const actor = await requireAbility("users.write");
  const id = textValue(formData.get("id"));
  const base = id ? `/admin/users/${id}` : "/admin/users/new";
  const name = textValue(formData.get("name"));
  const email = textValue(formData.get("email")).toLowerCase();
  const password = String(formData.get("password") || "");
  const phone = textValue(formData.get("phone"));
  const shelfNote = textValue(formData.get("shelfNote"));
  const notifyOnFile = checkedYes(formData, "notifyOnFile");
  const active = checkedYes(formData, "active");
  const roleId = textValue(formData.get("roleId"));
  if (validatePersonName(name)) fail(base, "name");
  if (validateEmail(email)) fail(base, "email");
  if (phone.length > 40 || shelfNote.length > 240) fail(base, "fields");

  const existing = id ? await prisma.user.findUnique({ where: { id }, include: { role: true } }) : null;
  if (id && !existing) fail("/admin/users", "user-missing");

  if (actor.role === "STAFF" && existing && roleId && roleId !== existing.roleId) {
    redirect("/forbidden");
  }
  if (actor.role === "STAFF" && !existing && roleId) {
    const picked = await prisma.role.findUnique({ where: { id: roleId } });
    if (picked && picked.name !== "USER") redirect("/forbidden");
  }

  let role = existing ? existing.role : await prisma.role.findUnique({ where: { name: "USER" } });
  if (actor.role === "ADMIN") {
    const picked = await prisma.role.findUnique({ where: { id: roleId } });
    if (!picked) fail(base, "role-missing");
    role = picked;
  } else if (!role) {
    fail(base, "role-missing");
  }
  if (!role) fail(base, "role-missing");

  if (existing?.role.name === "ADMIN" && (!active || role.name !== "ADMIN")) {
    const otherAdmins = await prisma.user.count({
      where: { active: true, role: { name: "ADMIN" }, NOT: { id: existing.id } },
    });
    if (otherAdmins === 0) fail(base, "user-last-admin");
  }

  const clash = await prisma.user.findFirst({ where: { email, NOT: id ? { id } : undefined } });
  if (clash) fail(base, "taken");
  if (!existing && validatePassword(password)) fail(base, "password");
  if (existing && password && validatePassword(password)) fail(base, "password");

  const data = {
    name,
    email,
    phone,
    shelfNote,
    notifyOnFile,
    active,
    roleId: role.id,
    ...(password ? { passwordHash: await bcrypt.hash(password, 10) } : {}),
  };

  if (existing) {
    await prisma.user.update({ where: { id: existing.id }, data });
    await writeAudit(actor.id, "users.update", "User", existing.id, `Updated ${email}.`);
    redirect(`/admin/users/${existing.id}?notice=user-saved`);
  }
  const created = await prisma.user.create({
    data: { ...data, passwordHash: data.passwordHash || (await bcrypt.hash(password, 10)) },
  });
  await writeAudit(actor.id, "users.create", "User", created.id, `Created ${email} as ${role.name}.`);
  redirect(`/admin/users/${created.id}?notice=user-saved`);
}

export async function deleteUser(formData: FormData) {
  const actor = await requireUser();
  if (actor.role === "STAFF" || actor.role !== "ADMIN" || !can(actor, "users.delete")) redirect("/forbidden");
  const id = textValue(formData.get("id"));
  if (formData.get("confirm") !== "yes") fail(`/admin/users/${id}`, "confirm");
  if (id === actor.id) fail(`/admin/users/${id}`, "user-self");
  const existing = await prisma.user.findUnique({ where: { id }, include: { role: true } });
  if (!existing) fail("/admin/users", "user-missing");
  if (existing.role.name === "ADMIN") {
    const otherAdmins = await prisma.user.count({
      where: { active: true, role: { name: "ADMIN" }, NOT: { id } },
    });
    if (otherAdmins === 0) fail(`/admin/users/${id}`, "user-last-admin");
  }
  await writeAudit(actor.id, "users.delete", "User", id, `Deleted ${existing.email}.`);
  await prisma.user.delete({ where: { id } });
  redirect("/admin/users?notice=deleted");
}

export async function saveRole(formData: FormData) {
  const actor = await requireUser();
  if (actor.role === "STAFF" || actor.role !== "ADMIN" || !can(actor, "roles.write")) redirect("/forbidden");
  const id = textValue(formData.get("id"));
  const role = await prisma.role.findUnique({ where: { id } });
  if (!role) fail("/admin/roles", "role-missing");
  const description = textValue(formData.get("description"));
  if (!parseBounded(description, 8, 400)) fail(`/admin/roles/${id}`, "note");
  const selected = formData.getAll("permission").filter((value): value is string => typeof value === "string");
  const known = await prisma.permission.findMany({ where: { id: { in: selected } } });
  if (role.name !== "ADMIN" && known.some((permission) => permission.key === "users.delete" || permission.key === "roles.write")) {
    fail(`/admin/roles/${id}`, "staff-guard");
  }
  await prisma.$transaction([
    prisma.role.update({ where: { id }, data: { description } }),
    prisma.rolePermission.deleteMany({ where: { roleId: id } }),
    ...(known.length
      ? [prisma.rolePermission.createMany({ data: known.map((permission) => ({ roleId: id, permissionId: permission.id })) })]
      : []),
  ]);
  await writeAudit(actor.id, "roles.update", "Role", id, `Updated ${role.name} permissions (${known.length}).`);
  redirect(`/admin/roles/${id}?notice=role-saved`);
}

export async function saveSettings(formData: FormData) {
  const actor = await requireAbility("settings.write");
  const companyName = textValue(formData.get("companyName"));
  const supportEmail = textValue(formData.get("supportEmail")).toLowerCase();
  const flag = checkedYes(formData, "shelfEnabled") ? "true" : "false";
  if (!parseBounded(companyName, 2, 60)) fail("/admin/settings", "setting");
  if (validateEmail(supportEmail)) fail("/admin/settings", "email");
  const entries = [
    ["companyName", companyName],
    ["supportEmail", supportEmail],
    ["shelfEnabled", flag],
  ] as const;
  for (const [key, value] of entries) {
    await prisma.setting.upsert({ where: { key }, update: { value }, create: { key, value } });
  }
  await writeAudit(actor.id, "settings.update", "Setting", null, `shelfEnabled=${flag}; company=${companyName}.`);
  redirect("/admin/settings?notice=settings-saved");
}

export async function runJobsAction() {
  const actor = await requireAbility("jobs.process");
  const summary = await processDueJobs();
  await writeAudit(
    actor.id,
    "jobs.run",
    "Job",
    null,
    `Processed ${summary.processed}: ${summary.completed} completed, ${summary.failed} failed.`,
  );
  redirect(`/admin/jobs?notice=jobs-ran&processed=${summary.processed}&completed=${summary.completed}&failed=${summary.failed}`);
}

export async function queueShelfJob(formData: FormData) {
  const actor = await requireAbility("jobs.process");
  const pickId = textValue(formData.get("pickId"));
  const pick = await prisma.pick.findUnique({ where: { id: pickId }, include: { user: true } });
  if (!pick) fail("/admin/jobs", "pick-missing");
  if (!(await shelfEnabled())) fail("/admin/jobs", "flag-off");
  const job = await enqueueShelf(actor.id, pick.id);
  if (!job) redirect("/admin/jobs?notice=job-exists");
  await writeAudit(actor.id, "jobs.queue", "Job", job.id, `Queued SHELF for ${pick.user.email} tag ${pick.tag}.`);
  redirect(`/admin/jobs/${job.id}?notice=job-queued`);
}
