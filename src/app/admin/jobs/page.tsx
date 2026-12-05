import Link from "next/link";
import { PageHead } from "@/components/article";
import { Flash } from "@/components/flash";
import { prisma } from "@/lib/db";
import { formatWhen } from "@/lib/format";
import type { Query } from "@/lib/types";
import { queueShelfJob, runJobsAction } from "@/server/admin-actions";
import { requireAbility } from "@/server/session";

export default async function JobsPage({ searchParams }: { searchParams: Promise<Query> }) {
  const query = await searchParams;
  await requireAbility("jobs.read");
  const [jobs, picks] = await Promise.all([
    prisma.job.findMany({ orderBy: { createdAt: "desc" }, take: 40, include: { createdBy: true } }),
    prisma.pick.findMany({ include: { user: true }, orderBy: { createdAt: "desc" } }),
  ]);
  return (
    <>
      <PageHead eyebrow="Jobs" title="The SHELF queue." lede="Run due jobs uses the same processor as npm run jobs. A queued row files one pick." />
      <Flash query={query} />
      <form action={runJobsAction}>
        <button className="btn" type="submit">Run due jobs</button>
      </form>
      <form action={queueShelfJob} className="sheet">
        <label className="field">
          Pick to queue
          <select name="pickId" required>
            {picks.map((pick) => (
              <option key={pick.id} value={pick.id}>{pick.tag} · {pick.user.email}</option>
            ))}
          </select>
        </label>
        <button className="btn-navy" type="submit">Queue SHELF</button>
      </form>
      <div className="table-wrap">
        <table className="table">
          <thead>
            <tr><th>Type</th><th>Status</th><th>When</th><th>Result</th></tr>
          </thead>
          <tbody>
            {jobs.map((job) => (
              <tr key={job.id}>
                <td><Link href={`/admin/jobs/${job.id}`}>{job.type}</Link></td>
                <td>{job.status}</td>
                <td>{formatWhen(job.createdAt)}</td>
                <td>{job.result || job.lastError || "Waiting"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
