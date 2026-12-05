import { PageHead } from "@/components/article";
import { prisma } from "@/lib/db";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "Pricing",
  "Shelf Pick plans describe this install. There is no checkout and no card form.",
);

export default async function PricingPage() {
  let plans: { id: string; name: string; price: string; period: string; description: string; features: string; highlighted: boolean }[] = [];
  try {
    plans = await prisma.pricingPlan.findMany({ orderBy: { sortOrder: "asc" } });
  } catch {
    plans = [];
  }
  return (
    <div className="stack">
      <PageHead
        eyebrow="Pricing"
        title="Plans without a checkout."
        lede="The prices below are labels for a conversation. This site does not take a card, start a trial charge, or send a receipt."
      />
      <div className="grid-3">
        {plans.map((plan) => (
          <article className="card stack" key={plan.id}>
            <p className="eyebrow">{plan.highlighted ? "This install" : plan.period}</p>
            <h2>{plan.name}</h2>
            <p className="sum">{plan.price}</p>
            <p>{plan.description}</p>
            <ul>
              {plan.features.split("\n").map((line) => (
                <li key={line}>{line}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </div>
  );
}
