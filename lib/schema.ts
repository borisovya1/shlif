import { site } from "@/lib/site";

/** Телефон в международном формате (+79685662424) из tel:-ссылки. */
const telephone = site.phone.href.replace(/^tel:/, "");

/**
 * Организация для schema.org. Только реальные данные с сайта.
 * TODO: когда появится реальный адрес офиса — добавить address (PostalAddress:
 * streetAddress, addressLocality, postalCode) и geo; заглушку «г. Москва» не использовать.
 * TODO: когда появятся ссылки на профили (Яндекс Карты, 2ГИС, VK) — добавить в sameAs.
 */
export const localBusinessSchema = {
  "@context": "https://schema.org",
  "@type": "HomeAndConstructionBusiness",
  "@id": `${site.url}/#organization`,
  name: site.name,
  description: site.description,
  url: `${site.url}/`,
  image: `${site.url}/opengraph-image.png`,
  logo: `${site.url}/apple-touch-icon.png`,
  telephone,
  email: site.email.display,
  areaServed: [
    { "@type": "AdministrativeArea", name: "Москва" },
    { "@type": "AdministrativeArea", name: "Московская область" },
  ],
  openingHoursSpecification: {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: [
      "Monday",
      "Tuesday",
      "Wednesday",
      "Thursday",
      "Friday",
      "Saturday",
      "Sunday",
    ],
    opens: "09:00",
    closes: "21:00",
  },
} as const;
