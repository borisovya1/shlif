import type { Metadata, Viewport } from "next";
import { Golos_Text, Unbounded } from "next/font/google";

import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { ModalProvider } from "@/components/modals/ModalProvider";
import CookieConsent from "@/components/ui/CookieConsent";
import MobileActionBar from "@/components/ui/MobileActionBar";
import YandexMetrika from "@/components/analytics/YandexMetrika";
import { site } from "@/lib/site";

import "./globals.css";

// Пара шрифтов: Unbounded (широкий геометрический гротеск) — заголовки и акценты,
// Golos Text (гротеск с русской кириллицей) — основной текст и интерфейс.
// У Unbounded нет курсива — italic в акцентах не используем.
const golos = Golos_Text({
  subsets: ["latin", "cyrillic"],
  display: "swap",
  variable: "--font-golos",
});

const unbounded = Unbounded({
  subsets: ["latin", "cyrillic"],
  display: "swap",
  variable: "--font-unbounded",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.tagline} в ${site.regionShort} | ${site.name}`,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  applicationName: site.name,
  // Фавиконка: SVG (рекомендован Яндексом), ICO для старых браузеров, PNG 120×120 для сервисов Яндекса
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "48x48" },
      { url: "/icon-120.png", type: "image/png", sizes: "120x120" },
      { url: "/favicon.svg", type: "image/svg+xml" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180" }],
  },
  authors: [{ name: site.name }],
  openGraph: {
    type: "website",
    locale: "ru_RU",
    siteName: site.name,
    title: `${site.tagline} в ${site.regionShort} | ${site.name}`,
    description: site.description,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
};

export const viewport: Viewport = {
  themeColor: "#1b1713",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

// При перезагрузке открываем страницу с начала: без восстановления скролла
// и без прыжка к якорю из адреса (например, /#quiz после кнопки «Рассчитать»).
// Скрипт должен выполниться до разбора разметки, иначе браузер успеет прокрутить к якорю.
const resetScrollOnReloadScript = `(function(){try{var n=performance.getEntriesByType("navigation")[0];if(!n||n.type!=="reload")return;history.scrollRestoration="manual";if(location.hash)history.replaceState(history.state,"",location.pathname+location.search);window.scrollTo(0,0);}catch(e){}})();`;

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "HomeAndConstructionBusiness",
  name: site.name,
  description: site.description,
  telephone: site.phone.display,
  email: site.email.display,
  address: {
    "@type": "PostalAddress",
    addressLocality: site.address.display,
    addressCountry: "RU",
  },
  areaServed: { "@type": "AdministrativeArea", name: site.region },
  openingHours: "Mo-Su 09:00-21:00",
  priceRange: "$$",
  url: site.url,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ru" className={`${golos.variable} ${unbounded.variable}`}>
      <body className="font-sans antialiased">
        <script dangerouslySetInnerHTML={{ __html: resetScrollOnReloadScript }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
        />
        <ModalProvider>
          <Header />
          <main id="top">{children}</main>
          <Footer />
          <MobileActionBar />
          <CookieConsent />
          <YandexMetrika />
        </ModalProvider>
      </body>
    </html>
  );
}
