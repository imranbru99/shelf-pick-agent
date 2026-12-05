import type { Metadata } from "next";
import Script from "next/script";
import { THEME_KEY } from "@/lib/constants";
import { publicBrand } from "@/lib/settings";
import "./globals.css";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  let company = "Shelf Pick";
  let description =
    "Shelf Pick stores a title, an author, and one tag word. A member picks a tag. SHELF files the titles with that exact tag, in title order.";
  try {
    const brand = await publicBrand();
    company = brand.companyName;
    description = `${company} files titles that share an exact tag word. The list is title order. There is no recommendation model.`;
  } catch {
    company = "Shelf Pick";
  }
  return {
    metadataBase: new URL(process.env.APP_URL || "http://localhost:3000"),
    title: { default: `${company} · Exact tag, title order`, template: `%s · ${company}` },
    description,
    applicationName: company,
    openGraph: { type: "website", siteName: company, title: company, description },
    twitter: { card: "summary", title: company, description },
  };
}

const themeBoot = `(function(){try{var k=${JSON.stringify(THEME_KEY)};var t=localStorage.getItem(k);if(t!=="light"&&t!=="dark"){t=window.matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light";}document.documentElement.setAttribute("data-theme",t);}catch(e){}})();`;

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" data-theme="light" suppressHydrationWarning>
      <body className="bg-page font-sans text-ink antialiased">
        <Script id="theme-boot" strategy="beforeInteractive">
          {themeBoot}
        </Script>
        <div className="spine-rail" aria-hidden="true" />
        <a className="skip-link" href="#main">Skip to content</a>
        {children}
      </body>
    </html>
  );
}
