import { notFound } from "next/navigation";
import { PageHead } from "@/components/article";
import { prisma } from "@/lib/db";
import { formatWhen } from "@/lib/format";
import { requireAbility } from "@/server/session";

type Props = { params: Promise<{ id: string }> };

export default async function MessagePage({ params }: Props) {
  const { id } = await params;
  await requireAbility("messages.read");
  const message = await prisma.contactMessage.findUnique({ where: { id } });
  if (!message) notFound();
  return (
    <>
      <PageHead eyebrow={formatWhen(message.createdAt)} title={message.subject} lede={`${message.name} · ${message.email}`} />
      <article className="card"><p>{message.message}</p></article>
    </>
  );
}
