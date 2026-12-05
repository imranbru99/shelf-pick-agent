import { JOB_TYPE } from "@/lib/constants";
import { prisma } from "@/lib/db";
import { fileShelf } from "@/lib/shelf";
import { shelfEnabled } from "@/lib/settings";

type ShelfPayload = { pickId?: string };

export function parseJobPayload(payload: string): ShelfPayload {
  try {
    const parsed = JSON.parse(payload) as ShelfPayload;
    return { pickId: typeof parsed.pickId === "string" ? parsed.pickId : undefined };
  } catch {
    return {};
  }
}

export async function enqueueShelf(createdById: string, pickId: string) {
  if (!(await shelfEnabled())) return null;
  const pending = await prisma.job.findMany({
    where: { type: JOB_TYPE, status: "pending" },
    select: { payload: true },
  });
  const same = pending.some((job) => parseJobPayload(job.payload).pickId === pickId);
  if (same) return null;
  return prisma.job.create({
    data: {
      type: JOB_TYPE,
      payload: JSON.stringify({ pickId }),
      status: "pending",
      runAt: new Date(),
      createdById,
    },
  });
}

async function runJob(type: string, payload: string, actorId: string | null) {
  if (type !== JOB_TYPE) {
    throw new Error(`No handler is registered for job type ${type}.`);
  }
  const parsed = parseJobPayload(payload);
  if (!parsed.pickId) throw new Error("SHELF needs a pickId.");
  return fileShelf(parsed.pickId, actorId);
}

export async function processDueJobs(now = new Date()) {
  const due = await prisma.job.findMany({
    where: { status: "pending", runAt: { lte: now } },
    orderBy: { runAt: "asc" },
    take: 25,
  });
  const summary = { processed: 0, completed: 0, failed: 0 };

  for (const job of due) {
    const locked = await prisma.job.updateMany({
      where: { id: job.id, status: "pending" },
      data: { status: "processing", attempts: { increment: 1 } },
    });
    if (locked.count === 0) continue;
    summary.processed += 1;
    try {
      const result = await runJob(job.type, job.payload, job.createdById);
      await prisma.job.update({
        where: { id: job.id },
        data: { status: "completed", result: result.slice(0, 4000), lastError: "" },
      });
      summary.completed += 1;
    } catch (error) {
      const message = error instanceof Error ? error.message : "Job failed";
      await prisma.job.update({
        where: { id: job.id },
        data: { status: "failed", lastError: message.slice(0, 1000) },
      });
      summary.failed += 1;
    }
  }

  return summary;
}
