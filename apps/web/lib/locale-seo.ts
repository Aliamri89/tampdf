import type { Metadata } from "next";
import { defaultLocale, indexableLocales, type Locale } from "@tampdf/config";

/** hreflang map for one page: the indexable languages plus `x-default`. `path` has no locale ("" for the homepage). */
export function languageAlternates(
  path: string,
  indexable: readonly Locale[] = indexableLocales,
  origin = "",
): Record<string, string> {
  return {
    ...Object.fromEntries(indexable.map((locale) => [locale, `${origin}/${locale}${path}`])),
    "x-default": `${origin}/${defaultLocale}${path}`,
  };
}

/**
 * The robots / canonical / hreflang part of a page's metadata. The canonical
 * is always the page itself. A language outside `indexable` gets
 * `noindex, follow` and no hreflang: listing pages that must not be indexed
 * as alternates would contradict the noindex.
 */
export function localeSeo(
  locale: Locale,
  path: string,
  indexable: readonly Locale[] = indexableLocales,
): Pick<Metadata, "robots" | "alternates"> {
  const canonical = `/${locale}${path}`;
  if (!indexable.includes(locale)) {
    return { robots: { index: false, follow: true }, alternates: { canonical } };
  }
  return { alternates: { canonical, languages: languageAlternates(path, indexable) } };
}
