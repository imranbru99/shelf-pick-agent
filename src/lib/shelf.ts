import { writeAudit } from "@/lib/audit";
import { prisma } from "@/lib/db";
import { titleList } from "@/lib/format";
import { orderSpines } from "@/lib/lines";
import { shelfEnabled } from "@/lib/settings";
import type { FiledLine } from "@/lib/types";

export async function fileShelf(pickId: string, actorId: string | null) {
  const pick = await prisma.pick.findUnique({ where: { id: pickId }, include: { user: true } });
  if (!pick) throw new Error("That pick is no longer on this shelf.");

  if (!(await shelfEnabled())) {
    return `Skipped the ${pick.tag} pick because shelfEnabled is off. The filed titles were left unchanged.`;
  }

  const spines = await prisma.spine.findMany({ where: { tag: pick.tag } });
  const ordered = orderSpines(spines);
  const lines: FiledLine[] = ordered.map((spine) => ({ title: spine.title, author: spine.author }));
  const titlesJson = JSON.stringify(lines);
  const existing = await prisma.shelfFiling.findUnique({ where: { pickId } });

  await prisma.shelfFiling.upsert({
    where: { pickId },
    create: { pickId, userId: pick.userId, tag: pick.tag, titlesJson, titleCount: lines.length },
    update: { tag: pick.tag, titlesJson, titleCount: lines.length },
  });

  const label = lines.length === 1 ? "1 title" : `${lines.length} titles`;
  const detail = `Filed ${label} for tag ${pick.tag} in title order: ${titleList(lines)}.`;

  if (pick.user.notifyOnFile && (!existing || existing.titlesJson !== titlesJson)) {
    await prisma.notice.create({
      data: {
        userId: pick.userId,
        title: `${pick.tag} shelf filed`,
        body: detail,
      },
    });
  }

  await writeAudit(actorId, "shelves.file", "ShelfFiling", pickId, detail);
  return detail;
}
