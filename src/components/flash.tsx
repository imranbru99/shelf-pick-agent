import { flashMessage } from "@/lib/flash";
import type { Query } from "@/lib/types";
import { one } from "@/lib/validators";

export function Flash({ query }: { query: Query }) {
  const message = flashMessage(one(query.error), one(query.notice), one(query.processed), one(query.completed), one(query.failed));
  if (!message) return null;
  return (
    <p className={message.tone === "bad" ? "flash flash-bad" : "flash flash-ok"} role="status">
      {message.text}
    </p>
  );
}
