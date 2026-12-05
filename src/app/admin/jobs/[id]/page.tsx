import { notFound } from "next/navigation";
import { PageHead } from "@/components/article";
import { Flash } from "@/components/flash";
import { prisma } from "@/lib/db";
import { formatWhen } from "@/lib/format";
import type { Query } from "@/lib/types";
import { requireAbility } from "@/server/session";

type Props = { params: Promise<{ id: string }>; searchParams: Promise<Query> };

export default async function JobDetailPage({ params, searchParams }: Props) {
  const [{ id }, query] = await Promise.all([params, searchParams]);
  await requireAbility("jobs.read");
  const job = await prisma.job.findUnique({ where: { id }, include: { createdBy: true } });
  if (!job) notFound();
  return (
    <>
      <PageHead eyebrow={job.type} title={job.status} lede={`Created ${formatWhen(job.createdAt)} by ${job.createdBy?.email || "the seed"}.`} />
      <Flash query={query} />
      <div className="card stack">
        <p>Attempts: {job.attempts}</p>
        <p>Payload: {job.payload}</p>
        <p>{job.result || "No result yet."}</p>
        {job.lastError ? <p>{job.lastError}</p> : null}
      </div>
    </>
  );
}
