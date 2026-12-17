import type { Metadata } from "next";

import { site } from "@/lib/site";

/** Картинка для соцсетей и мессенджеров, 1200×630 (public/og-image.png). */
export const ogImage = {
  url: "/og-image.png",
  width: 1200,
  height: 630,
  alt: `${site.name}: отделка деревянных домов в ${site.regionIn}`,
} as const;

/**
 * openGraph и twitter для страницы. Next.js не сливает openGraph страницы с корневым,
 * а заменяет целиком, поэтому тип, локаль и картинку задаём явно на каждой индексируемой странице.
 */
export function socialMeta(input: {
  path: string;
  title: string;
  description: string;
}): Pick<Metadata, "openGraph" | "twitter"> {
  return {
    openGraph: {
      type: "website",
      locale: "ru_RU",
      siteName: site.name,
      url: input.path,
      title: input.title,
      description: input.description,
      images: [ogImage],
    },
    twitter: {
      card: "summary_large_image",
      title: input.title,
      description: input.description,
      images: [ogImage.url],
    },
  };
}
