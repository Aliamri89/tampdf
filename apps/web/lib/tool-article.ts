import { articleSlugForTool } from "@/content/tool-guides";
import { getPayloadClient } from "@/lib/payload-client";
import type { Post } from "@/payload/payload-types";

/**
 * The in-depth article written for a tool, for the banner on its page. The
 * banner is an extra: a missing article or a database problem simply leaves
 * it out and never takes the tool page down.
 */
export async function getToolArticle(toolSlug: string, locale: "en" | "ar"): Promise<Post | null> {
  try {
    const payload = await getPayloadClient();
    const { docs } = await payload.find({
      collection: "posts",
      where: { slug: { equals: articleSlugForTool(toolSlug) }, status: { equals: "published" } },
      locale,
      depth: 1,
      limit: 1,
    });
    return (docs[0] as Post | undefined) ?? null;
  } catch (error) {
    console.error(`getToolArticle(${toolSlug}) failed, hiding the article banner:`, error);
    return null;
  }
}
