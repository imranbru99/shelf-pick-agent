import { PageHead } from "@/components/article";
import { Flash } from "@/components/flash";
import { prisma } from "@/lib/db";
import type { Query } from "@/lib/types";
import { savePlan } from "@/server/content-actions";
import { requireAbility } from "@/server/session";

export default async function AdminPricingPage({ searchParams }: { searchParams: Promise<Query> }) {
  const query = await searchParams;
  await requireAbility("content.write");
  const plans = await prisma.pricingPlan.findMany({ orderBy: { sortOrder: "asc" } });
  return (
    <>
      <PageHead eyebrow="Pricing" title="Plan text, still with no checkout." lede="Saving a plan changes the public page. It does not open a payment form." />
      <Flash query={query} />
      <div className="stack">
        {plans.map((plan) => (
          <form action={savePlan} className="sheet" key={plan.id}>
            <input type="hidden" name="id" value={plan.id} />
            <label className="field">Name<input name="name" defaultValue={plan.name} required /></label>
            <label className="field">Price<input name="price" defaultValue={plan.price} required /></label>
            <label className="field">Period<input name="period" defaultValue={plan.period} required /></label>
            <label className="field">Description<textarea name="description" defaultValue={plan.description} required /></label>
            <label className="field">Features, one per line<textarea name="features" defaultValue={plan.features} required /></label>
            <label className="check">
              <input type="checkbox" name="highlighted" value="yes" defaultChecked={plan.highlighted} />
              <span>Highlight on the public page</span>
            </label>
            <button className="btn" type="submit">Save plan</button>
          </form>
        ))}
      </div>
    </>
  );
}
