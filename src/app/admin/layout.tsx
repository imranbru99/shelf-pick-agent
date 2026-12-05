import { AdminFrame } from "@/components/shells";
import { publicBrand } from "@/lib/settings";
import { requireStaff } from "@/server/session";

export const dynamic = "force-dynamic";

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const [user, brand] = await Promise.all([requireStaff(), publicBrand()]);
  return (
    <AdminFrame user={user} companyName={brand.companyName}>
      {children}
    </AdminFrame>
  );
}
