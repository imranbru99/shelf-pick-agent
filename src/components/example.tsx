import { DESERT_SPINE, RIVER_SPINES } from "@/lib/sample";

const tones = ["rust", "navy"] as const;

export function WorkedExample() {
  return (
    <div className="grid-3">
      {RIVER_SPINES.map((spine, index) => (
        <article key={spine.title} className={`spine ${tones[index]}`}>
          <p className="tag">{spine.tag}</p>
          <h3>{spine.title}</h3>
          <p>{spine.author}</p>
        </article>
      ))}
      <article className="spine moss">
        <p className="tag">{DESERT_SPINE.tag}</p>
        <h3>{DESERT_SPINE.title}</h3>
        <p>{DESERT_SPINE.author}</p>
      </article>
    </div>
  );
}
