import { PageHead } from "@/components/article";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "The pick",
  "A Shelf Pick member chooses one tag word. The pick is the request SHELF files. It is not a search for similar books.",
);

export default function PickPage() {
  return (
    <div className="stack">
      <PageHead
        eyebrow="The pick"
        title="The member names the tag."
        lede="A pick is a saved word on a member card. SHELF answers that word and no other."
      />
      <div className="prose">
        <p>On the desk, New pick asks for the tag. The known words from the catalog appear as suggestions so rivers is easy to spell the same way the clerk stored it. Typing deserts files the desert title. Typing a word that was never stored files an empty list.</p>
        <h2>What a pick does not do</h2>
        <p>It does not rank the member taste. It does not remember a previous pick in order to propose the next one. Two picks are two separate requests. A rivers pick and a deserts pick can both sit on the same card, and each filing stays with its own word.</p>
        <p>If shelfEnabled is off, the pick is still saved. The notice on the desk says the filed titles were left unchanged. Turning the flag back on does not rewrite history until someone queues SHELF or the member makes a new pick while the flag is on.</p>
      </div>
    </div>
  );
}
