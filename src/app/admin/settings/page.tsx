import { PageHead } from "@/components/article";
import { Flash } from "@/components/flash";
import type { Query } from "@/lib/types";
import { publicBrand, shelfEnabled } from "@/lib/settings";
import { saveSettings } from "@/server/admin-actions";
import { requireAbility } from "@/server/session";

export default async function SettingsPage({ searchParams }: { searchParams: Promise<Query> }) {
  const query = await searchParams;
  await requireAbility("settings.write");
  const [brand, flag] = await Promise.all([publicBrand(), shelfEnabled()]);
  return (
    <>
      <PageHead eyebrow="Settings" title="Name the install and the flag." lede="shelfEnabled controls whether SHELF may rewrite a filing. Turning it off does not delete spines." />
      <Flash query={query} />
      <form action={saveSettings} className="sheet narrow">
        <label className="field">Install name<input name="companyName" defaultValue={brand.companyName} required minLength={2} maxLength={60} /></label>
        <label className="field">Support email<input name="supportEmail" type="email" defaultValue={brand.supportEmail} required /></label>
        <label className="check">
          <input type="checkbox" name="shelfEnabled" value="yes" defaultChecked={flag} />
          <span>shelfEnabled</span>
        </label>
        <button className="btn" type="submit">Save settings</button>
      </form>
    </>
  );
}
