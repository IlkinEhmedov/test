// app/[locale]/layout.jsx
import { routeManifest } from "@/lib/routeManifest";
import Navbar from "@/components/layout/Navbar";

export default async function LocaleLayout({ children, params }) {
  const { locale } = await params;
  console.log("locale", locale);
  const navItems = Object.values(routeManifest).map((item) => ({
    label: item.page,
    href: `/${locale}${item.locales[locale]}`,
  }));
  console.log("navItems", navItems);
  return (
    <html>
      <body>
        <Navbar locale={locale} navItems={navItems} />
        {children}
      </body>
    </html>
  );
}
