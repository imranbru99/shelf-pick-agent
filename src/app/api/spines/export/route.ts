import { csvRow } from "@/lib/csv";
import { prisma } from "@/lib/db";
import { orderSpines } from "@/lib/lines";
import { can, getSessionUser } from "@/server/session";

export async function GET() {
  const user = await getSessionUser();
  if (!user || !can(user, "spines.read")) {
    return new Response("Forbidden", { status: 403 });
  }
  const spines = orderSpines(await prisma.spine.findMany());
  const lines = ["title,author,tag", ...spines.map((spine) => csvRow([spine.title, spine.author, spine.tag]))];
  return new Response(lines.join("\n"), {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": 'attachment; filename="shelf-spines.csv"',
    },
  });
}
