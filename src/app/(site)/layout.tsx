import { SiteFrame } from "@/components/shells";
import { publicBrand } from "@/lib/settings";
import { getSessionUser } from "@/server/session";

export const dynamic = "force-dynamic";

export default async function SiteLayout({ children }: { children: React.ReactNode }) {
  const [user, brand] = await Promise.all([getSessionUser(), publicBrand()]);
  return (
    <SiteFrame user={user} companyName={brand.companyName}>
      {children}
    </SiteFrame>
  );
}
