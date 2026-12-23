import type { MetadataRoute } from "next";
import { indexableArticleLocales, indexableLocales, siteConfig, tools } from "@tampdf/config";
import { languageAlternates } from "@/lib/locale-seo";
import { getPayloadClient } from "@/lib/payload-client";

const STATIC_PAGE_PATHS = [
  "/about",
  "/contact",
  "/faq",
  "/privacy-policy",
  "/terms-of-service",
  "/cookie-policy",
];

// Only indexable languages are listed; the others are `noindex` (see lib/locale-seo.ts).
const pageAlternates = (path: string) => languageAlternates(path, indexableLocales, siteConfig.url);
const articleAlternates = (path: string) =>
  languageAlternates(path, indexableArticleLocales, siteConfig.url);

// Like `[locale]/layout.tsx`, this route is prerendered at build time (SSG)
// and would otherwise stay frozen with whatever posts existed at the last
// deploy -- a newly published article would never appear in sitemap.xml
// until the next rebuild. Revalidating in the background at most every 60s
// keeps it in sync with Payload without needing a full redeploy.
export const revalidate = 60;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const homeEntries: MetadataRoute.Sitemap = indexableLocales.map((locale) => ({
    url: `${siteConfig.url}/${locale}`,
    changeFrequency: "weekly",
    priority: 1,
    alternates: { languages: pageAlternates("") },
  }));

  const toolEntries: MetadataRoute.Sitemap = indexableLocales.flatMap((locale) =>
    tools.map((tool) => ({
      url: `${siteConfig.url}/${locale}/${tool.slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.8,
      alternates: { languages: pageAlternates(`/${tool.slug}`) },
    })),
  );

  const staticPageEntries: MetadataRoute.Sitemap = indexableLocales.flatMap((locale) =>
    STATIC_PAGE_PATHS.map((path) => ({
      url: `${siteConfig.url}/${locale}${path}`,
      changeFrequency: "yearly" as const,
      priority: 0.3,
      alternates: { languages: pageAlternates(path) },
    })),
  );

  const blogEntries: MetadataRoute.Sitemap = indexableArticleLocales.map((locale) => ({
    url: `${siteConfig.url}/${locale}/blog`,
    changeFrequency: "weekly" as const,
    priority: 0.5,
    alternates: { languages: articleAlternates("/blog") },
  }));

  const postEntries = await getPublishedPostEntries();

  return [...homeEntries, ...toolEntries, ...staticPageEntries, ...blogEntries, ...postEntries];
}

/**
 * Published blog posts, fetched from Payload. Isolated in its own
 * try/catch so a database outage at build or request time degrades the
 * sitemap to "every tool and static page" instead of failing it outright
 * -- matching this codebase's existing pattern (see lib/get-settings.ts)
 * of treating a DB error as "serve reduced content", never "crash".
 *
 * `slug` isn't a localized field (see payload/collections/Posts.ts -- it
 * has no `localized: true`, unlike title/excerpt/content), so a single,
 * locale-agnostic query covers every post once; the locale loop below only
 * varies the URL/hreflang, not which posts get fetched.
 */
async function getPublishedPostEntries(): Promise<MetadataRoute.Sitemap> {
  try {
    const payload = await getPayloadClient();
    const { docs: posts } = await payload.find({
      collection: "posts",
      where: { status: { equals: "published" } },
      depth: 0,
      limit: 0,
    });

    return indexableArticleLocales.flatMap((locale) =>
      posts.map((post) => {
        const path = `/blog/${post.slug}`;
        return {
          url: `${siteConfig.url}/${locale}${path}`,
          lastModified: post.updatedAt,
          changeFrequency: "monthly" as const,
          priority: 0.6,
          alternates: { languages: articleAlternates(path) },
        };
      }),
    );
  } catch (error) {
    console.error("sitemap: failed to fetch published posts, omitting them from sitemap.xml:", error);
    return [];
  }
}
