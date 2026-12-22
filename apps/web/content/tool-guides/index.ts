import type { Locale } from "@tampdf/config";
import { guideAr } from "./ar";
import { guideEn } from "./en";
import type { GuideLabels, ToolGuideText } from "./types";

/**
 * The written guide exists in English and Arabic only. Other languages keep
 * their own translated description (never English text) next to the same
 * drawings, see ToolGuide.
 */
export function getToolGuide(
  slug: string,
  locale: Locale,
): { text: ToolGuideText; labels: GuideLabels } | null {
  const content = locale === "ar" ? guideAr : locale === "en" ? guideEn : null;
  const text = content?.tools[slug];
  return content && text ? { text, labels: content.labels } : null;
}

/** The tools whose in-depth article has a different address from the tool itself. */
const ARTICLE_SLUGS: Record<string, string> = {
  "compress-pdf": "compress-pdf-without-losing-quality",
  "merge-pdf": "merge-pdf-files",
  "image-to-pdf": "jpg-to-pdf",
  "compress-image": "compress-images",
};

export const articleSlugForTool = (toolSlug: string): string => ARTICLE_SLUGS[toolSlug] ?? toolSlug;
