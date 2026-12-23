import type { Metadata } from "next";
import { defaultLocale, isValidLocale } from "@tampdf/config";
import { localeSeo } from "@/lib/locale-seo";

/** Builds locale-aware metadata (title, description, robots, canonical, hreflang) for a static informational page. */
export function buildStaticPageMetadata(
  rawLocale: string,
  path: string,
  title: string,
  description: string,
): Metadata {
  const locale = isValidLocale(rawLocale) ? rawLocale : defaultLocale;

  return {
    title,
    description,
    ...localeSeo(locale, path),
    openGraph: { title, description, url: `/${locale}${path}` },
    twitter: { title, description },
  };
}
