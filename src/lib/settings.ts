import { prisma } from "@/lib/db";

export async function getSetting(key: string, fallback = "") {
  const row = await prisma.setting.findUnique({ where: { key } });
  return row?.value ?? fallback;
}

export async function shelfEnabled() {
  return (await getSetting("shelfEnabled", "true")) === "true";
}

export async function publicBrand() {
  const [companyName, supportEmail] = await Promise.all([
    getSetting("companyName", "Shelf Pick"),
    getSetting("supportEmail", "desk@shelfpick.test"),
  ]);
  return { companyName, supportEmail };
}
