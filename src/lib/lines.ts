import type { FiledLine } from "@/lib/types";

export function orderSpines<T extends { title: string; author: string }>(rows: T[]) {
  return [...rows].sort((a, b) => {
    const byTitle = a.title.localeCompare(b.title, "en", { sensitivity: "base" });
    if (byTitle !== 0) return byTitle;
    return a.author.localeCompare(b.author, "en", { sensitivity: "base" });
  });
}

export function parseFiledLines(json: string): FiledLine[] {
  try {
    const parsed = JSON.parse(json) as unknown;
    if (!Array.isArray(parsed)) return [];
    return parsed.flatMap((row) => {
      if (!row || typeof row !== "object") return [];
      const record = row as { title?: unknown; author?: unknown };
      const title = typeof record.title === "string" ? record.title : "";
      const author = typeof record.author === "string" ? record.author : "";
      if (!title) return [];
      return [{ title, author }];
    });
  } catch {
    return [];
  }
}
