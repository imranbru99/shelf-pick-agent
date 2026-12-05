"use server";

import bcrypt from "bcryptjs";
import { redirect } from "next/navigation";
import { writeAudit } from "@/lib/audit";
import { prisma } from "@/lib/db";
import { fail } from "@/lib/http";
import { checkedYes, textValue, validatePassword, validatePersonName } from "@/lib/validators";
import { requireUser } from "@/server/session";

export async function saveProfile(formData: FormData) {
  const actor = await requireUser();
  const name = textValue(formData.get("name"));
  const phone = textValue(formData.get("phone"));
  const shelfNote = textValue(formData.get("shelfNote"));
  const notifyOnFile = checkedYes(formData, "notifyOnFile");
  if (validatePersonName(name)) fail("/profile", "name");
  if (phone.length > 40 || shelfNote.length > 240) fail("/profile", "fields");
  await prisma.user.update({
    where: { id: actor.id },
    data: { name, phone, shelfNote, notifyOnFile },
  });
  await writeAudit(actor.id, "profile.update", "User", actor.id, `Updated profile for ${actor.email}.`);
  redirect("/profile?notice=profile-saved");
}

export async function changePassword(formData: FormData) {
  const actor = await requireUser();
  const current = String(formData.get("current") || "");
  const password = String(formData.get("password") || "");
  const confirm = String(formData.get("confirm") || "");
  const user = await prisma.user.findUnique({ where: { id: actor.id } });
  if (!user) fail("/account", "user-missing");
  const matches = await bcrypt.compare(current, user.passwordHash);
  if (!matches) fail("/account", "current-password");
  if (validatePassword(password)) fail("/account", "password");
  if (password !== confirm) fail("/account", "password-match");
  await prisma.user.update({
    where: { id: actor.id },
    data: { passwordHash: await bcrypt.hash(password, 10) },
  });
  await writeAudit(actor.id, "profile.password", "User", actor.id, "Changed password.");
  redirect("/account?notice=password-saved");
}
