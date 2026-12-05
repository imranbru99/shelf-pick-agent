import { DeskFrame } from "@/components/shells";
import { publicBrand } from "@/lib/settings";
import { requireUser } from "@/server/session";

export const dynamic = "force-dynamic";

export default async function DeskLayout({ children }: { children: React.ReactNode }) {
  const [user, brand] = await Promise.all([requireUser(), publicBrand()]);
  return (
    <DeskFrame user={user} companyName={brand.companyName}>
      {children}
    </DeskFrame>
  );
}
