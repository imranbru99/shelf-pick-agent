"use server";

import { redirect } from "next/navigation";
import { writeAudit } from "@/lib/audit";
import { prisma } from "@/lib/db";
import { fail } from "@/lib/http";
import { enqueueShelf, processDueJobs } from "@/lib/jobs";
import { shelfEnabled } from "@/lib/settings";
import { parseTag, textValue } from "@/lib/validators";
import { can, requireUser } from "@/server/session";

export async function createPick(formData: FormData) {
  const actor = await requireUser();
  if (!can(actor, "picks.write.own")) redirect("/forbidden");
  const tag = parseTag(textValue(formData.get("tag")));
  if (!tag) fail("/picks/new", "tag");

  const pick = await prisma.pick.create({ data: { userId: actor.id, tag } });
  await writeAudit(actor.id, "picks.create", "Pick", pick.id, `Picked tag ${tag}.`);

  if (!(await shelfEnabled())) {
    redirect(`/picks/${pick.id}?notice=pick-saved-off`);
  }

  await enqueueShelf(actor.id, pick.id);
  await processDueJobs();
  redirect(`/picks/${pick.id}?notice=pick-filed`);
}

export async function deletePick(formData: FormData) {
  const actor = await requireUser();
  const id = textValue(formData.get("id"));
  const pick = await prisma.pick.findUnique({ where: { id } });
  if (!pick) fail("/picks", "pick-missing");
  const owns = pick.userId === actor.id && can(actor, "picks.write.own");
  const staff = can(actor, "picks.read.all");
  if (!owns && !staff) redirect("/forbidden");
  if (formData.get("confirm") !== "yes") fail(`/picks/${id}`, "confirm");
  await prisma.pick.delete({ where: { id } });
  await writeAudit(actor.id, "picks.delete", "Pick", id, `Removed pick ${pick.tag}.`);
  redirect("/picks?notice=pick-removed");
}
