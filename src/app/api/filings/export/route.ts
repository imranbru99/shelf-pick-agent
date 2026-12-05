import { csvRow } from "@/lib/csv";
import { prisma } from "@/lib/db";
import { parseFiledLines } from "@/lib/lines";
import { can, getSessionUser } from "@/server/session";

export async function GET(request: Request) {
  const user = await getSessionUser();
  if (!user) return new Response("Forbidden", { status: 403 });
  const all = new URL(request.url).searchParams.get("scope") === "all";
  if (all && !can(user, "export.shelves")) return new Response("Forbidden", { status: 403 });
  if (!all && !can(user, "shelves.read.own")) return new Response("Forbidden", { status: 403 });

  const filings = await prisma.shelfFiling.findMany({
    where: all ? {} : { userId: user.id },
    include: { user: { select: { email: true } } },
    orderBy: [{ tag: "asc" }, { createdAt: "asc" }],
  });
  const lines = ["tag,position,title,author,member"];
  for (const filing of filings) {
    const filed = parseFiledLines(filing.titlesJson);
    if (filed.length === 0) {
      lines.push(csvRow([filing.tag, "", "", "", filing.user.email]));
      continue;
    }
    filed.forEach((line, index) => {
      lines.push(csvRow([filing.tag, index + 1, line.title, line.author, filing.user.email]));
    });
  }
  return new Response(lines.join("\n"), {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": 'attachment; filename="shelf-filings.csv"',
    },
  });
}
