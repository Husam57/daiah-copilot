import type { Metadata } from "next";
import { Inter, Tajawal } from "next/font/google";
import { Providers } from "@/components/providers";
import { SITE_URL } from "@/lib/env";
import { getI18n } from "@/lib/i18n/server";
import "./globals.css";

const tajawal = Tajawal({
  variable: "--font-tajawal",
  // العربية فقط تُحمَّل مسبقاً؛ الحروف اللاتينية بخط Inter (خط الإنجليزية في التصميم)
  subsets: ["arabic"],
  weight: ["400", "500", "700", "800"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
  // لا تحميل مسبق: Tajawal يغطي اللاتينية في الصفحات العربية، وInter يُحمَّل عند الحاجة (الصفحات الإنجليزية)
  preload: false,
});


export async function generateMetadata(): Promise<Metadata> {
  const { t, locale } = await getI18n();
  return {
    metadataBase: new URL(SITE_URL),
    title: { default: t.meta.siteName, template: `%s · ${t.meta.siteName}` },
    description: t.meta.description,
    applicationName: t.meta.siteName,
    openGraph: {
      type: "website",
      siteName: t.meta.siteName,
      title: t.meta.siteName,
      description: t.meta.description,
      locale: locale === "ar" ? "ar_SA" : "en_US",
      alternateLocale: locale === "ar" ? "en_US" : "ar_SA",
      images: [{ url: "/brand/logo-main.png", width: 759, height: 734, alt: t.meta.siteName }],
    },
    twitter: {
      card: "summary",
      title: t.meta.siteName,
      description: t.meta.description,
      images: ["/brand/logo-main.png"],
    },
  };
}

export default async function RootLayout({ children }: LayoutProps<"/">) {
  const { locale, dir } = await getI18n();
  return (
    <html lang={locale} dir={dir} className={`${tajawal.variable} ${inter.variable} h-full`}>
      <body className="min-h-full">
        <Providers dir={dir}>{children}</Providers>
      </body>
    </html>
  );
}
