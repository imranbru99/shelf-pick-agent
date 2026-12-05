"use server";

import { redirect } from "next/navigation";
import { writeAudit } from "@/lib/audit";
import { prisma } from "@/lib/db";
import { fail } from "@/lib/http";
import { enqueueShelf } from "@/lib/jobs";
import { shelfEnabled } from "@/lib/settings";
import { parseAuthor, parseTag, parseTitle, textValue } from "@/lib/validators";
import { requireAbility } from "@/server/session";

async function queueTag(actorId: string, tag: string) {
  if (!(await shelfEnabled())) return;
  const picks = await prisma.pick.findMany({ where: { tag }, select: { id: true } });
  for (const pick of picks) {
    await enqueueShelf(actorId, pick.id);
  }
}

export async function saveSpine(formData: FormData) {
  const actor = await requireAbility("spines.write");
  const id = textValue(formData.get("id"));
  const base = id ? `/admin/spines/${id}` : "/admin/spines/new";
  const title = parseTitle(textValue(formData.get("title")));
  const author = parseAuthor(textValue(formData.get("author")));
  const tag = parseTag(textValue(formData.get("tag")));
  if (!title) fail(base, "title");
  if (!author) fail(base, "author");
  if (!tag) fail(base, "tag");

  if (id) {
    const existing = await prisma.spine.findUnique({ where: { id } });
    if (!existing) fail("/admin/spines", "spine-missing");
    await prisma.spine.update({ where: { id }, data: { title, author, tag } });
    await writeAudit(actor.id, "spines.update", "Spine", id, `Stored ${title} by ${author} under ${tag}.`);
    await queueTag(actor.id, existing.tag);
    if (existing.tag !== tag) await queueTag(actor.id, tag);
    redirect(`/admin/spines/${id}?notice=spine-saved`);
  }

  const created = await prisma.spine.create({
    data: { title, author, tag, storedById: actor.id },
  });
  await writeAudit(actor.id, "spines.create", "Spine", created.id, `Stored ${title} by ${author} under ${tag}.`);
  await queueTag(actor.id, tag);
  redirect(`/admin/spines/${created.id}?notice=spine-saved`);
}

export async function deleteSpine(formData: FormData) {
  const actor = await requireAbility("spines.write");
  const id = textValue(formData.get("id"));
  if (formData.get("confirm") !== "yes") fail(`/admin/spines/${id}`, "confirm");
  const existing = await prisma.spine.findUnique({ where: { id } });
  if (!existing) fail("/admin/spines", "spine-missing");
  await prisma.spine.delete({ where: { id } });
  await writeAudit(actor.id, "spines.delete", "Spine", id, `Removed ${existing.title} tagged ${existing.tag}.`);
  await queueTag(actor.id, existing.tag);
  redirect("/admin/spines?notice=spine-removed");
}
