export function formatWhen(date: Date) {
  return new Intl.DateTimeFormat("en-GB", {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(date);
}

export function titleList(lines: { title: string }[]) {
  if (lines.length === 0) return "no titles";
  return lines.map((line) => line.title).join("; ");
}
