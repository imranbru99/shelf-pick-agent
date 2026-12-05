import Link from "next/link";
import { PageHead } from "@/components/article";
import { prisma } from "@/lib/db";
import { formatWhen } from "@/lib/format";
import { requireAbility } from "@/server/session";

export default async function MessagesPage() {
  await requireAbility("messages.read");
  const messages = await prisma.contactMessage.findMany({ orderBy: { createdAt: "desc" } });
  return (
    <>
      <PageHead eyebrow="Messages" title="Notes saved from the contact form." lede="Nothing here was emailed. The row is the message." />
      <div className="table-wrap">
        <table className="table">
          <thead>
            <tr><th>When</th><th>From</th><th>Subject</th></tr>
          </thead>
          <tbody>
            {messages.map((message) => (
              <tr key={message.id}>
                <td>{formatWhen(message.createdAt)}</td>
                <td>{message.name}</td>
                <td><Link href={`/admin/messages/${message.id}`}>{message.subject}</Link></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {messages.length === 0 ? <p>No messages yet.</p> : null}
    </>
  );
}
