import { ArrowUp, BookOpen, ShieldCheck } from "lucide-react";
import type { ReactNode } from "react";
import { localeDirection, type Locale, type ToolDefinition } from "@tampdf/config";
import { ArticleImage } from "@/components/article/article-image";
import { LinkButton } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { getToolGuide } from "@/content/tool-guides";
import type { GuideBlock, GuideLabels } from "@/content/tool-guides/types";
import { getPostImage } from "@/lib/article";
import { getToolArticle } from "@/lib/tool-article";
import { cn } from "@/lib/utils";
import { SceneDefs, SceneFrame } from "./scene-kit";
import { privacyScene, toolScenes } from "./tool-scenes";

const HEADING = "text-balance text-2xl font-bold leading-snug tracking-tight text-foreground sm:text-3xl";

/** A picture beside its text; every other row swaps sides on wide screens. */
function Row({ scene, swap = false, children }: { scene: ReactNode; swap?: boolean; children: ReactNode }) {
  return (
    <div className="grid items-center gap-6 lg:grid-cols-2 lg:gap-14">
      <div className={cn("overflow-hidden rounded-xl border border-border", swap && "lg:order-2")}>
        <SceneFrame>{scene}</SceneFrame>
      </div>
      <div>{children}</div>
    </div>
  );
}

function RowText({ label, block: [title, text] }: { label: string; block: GuideBlock }) {
  return (
    <>
      <p className="text-[15px] font-bold text-brand-600 dark:text-brand-400">{label}</p>
      <h3 className="mt-2 text-balance text-xl font-bold leading-snug text-foreground sm:text-2xl">{title}</h3>
      <p className="mt-3 text-base leading-8 text-foreground/75 sm:text-lg sm:leading-9">{text}</p>
    </>
  );
}

/** Link to the tool's in-depth article, with its cover (or one of the drawings when it has none). */
async function ArticleBanner({
  slug,
  locale,
  labels,
  fallbackScene,
}: {
  slug: string;
  locale: "en" | "ar";
  labels: GuideLabels;
  fallbackScene: ReactNode;
}) {
  const post = await getToolArticle(slug, locale);
  if (!post) return null;
  const image = getPostImage(post);

  return (
    <Container className="pb-14 sm:pb-16">
      <div className="grid overflow-hidden rounded-xl border border-border bg-surface md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
        {/* Covers carry text, so they are framed at their own 1200×630 shape and never cropped. */}
        <div className="flex items-center p-4 pb-0 sm:p-6 sm:pb-0 md:pb-6 md:pe-0">
          <div className="w-full overflow-hidden rounded-lg bg-surface-muted">
            {image ? (
              <ArticleImage image={image} sizes="(min-width: 768px) 430px, 100vw" className="aspect-[40/21] w-full" />
            ) : (
              <SceneFrame>{fallbackScene}</SceneFrame>
            )}
          </div>
        </div>
        <div className="flex flex-col items-start justify-center p-6 sm:p-9">
          <p className="text-[15px] font-bold text-brand-600 dark:text-brand-400">{labels.article}</p>
          <h2 className="mt-2 text-balance text-xl font-bold leading-snug text-foreground sm:text-2xl">{post.title}</h2>
          {post.excerpt && (
            <p className="mt-2.5 line-clamp-3 text-base leading-7 text-foreground/70">{post.excerpt}</p>
          )}
          <LinkButton href={`/${locale}/blog/${post.slug}`} size="lg" className="mt-5">
            <BookOpen size={19} />
            {labels.articleButton}
          </LinkButton>
        </div>
      </div>
    </Container>
  );
}

/**
 * The illustrated explanation under a tool: what it does in three pictures, a
 * real-life example, one thing worth knowing, the steps, and a link to the
 * full article. Everything is server-rendered, so it adds no JavaScript.
 *
 * English and Arabic have a written guide. The other languages show their own
 * translated description beside the same drawings.
 */
export function ToolGuide({ tool, locale }: { tool: ToolDefinition; locale: Locale }) {
  const scenes = toolScenes[tool.slug];
  const rtl = localeDirection[locale] === "rtl";
  const guide = getToolGuide(tool.slug, locale);

  if (!scenes || !guide) {
    return (
      <Container maxWidth="5xl" className="pb-14 sm:pb-16">
        <SceneDefs />
        <div className="space-y-10 lg:space-y-14">
          {tool.longDescription.map((paragraph, index) => {
            const text = <p className="text-base leading-8 text-foreground/75 sm:text-lg sm:leading-9">{paragraph}</p>;
            // The closing paragraph is about privacy on every tool but Compress PDF, where it is about levels.
            const isPrivacy = index === tool.longDescription.length - 1 && tool.slug !== "compress-pdf";
            const scene = isPrivacy ? privacyScene : scenes?.[index === 0 ? 0 : 2];
            return scene ? (
              <Row key={index} scene={scene(rtl)} swap={index % 2 === 1}>
                {text}
              </Row>
            ) : (
              <div key={index}>{text}</div>
            );
          })}
        </div>
      </Container>
    );
  }

  const { text, labels } = guide;

  return (
    <>
      <SceneDefs />
      <Container className="pb-14 sm:pb-16">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className={HEADING}>{text.heading}</h2>
          <p className="mt-3 text-pretty text-base leading-8 text-foreground/70 sm:text-lg">{text.lead}</p>
        </div>
        <ul className="mt-8 grid gap-5 md:grid-cols-3 lg:gap-6">
          {text.cards.map(([title, body], index) => (
            <li key={title} className="flex flex-col overflow-hidden rounded-xl border border-border bg-surface">
              <SceneFrame className="border-b border-border">{scenes[index](rtl)}</SceneFrame>
              <div className="p-5 sm:p-6">
                <h3 className="text-lg font-bold leading-snug text-foreground">{title}</h3>
                <p className="mt-2 text-base leading-7 text-foreground/70">{body}</p>
              </div>
            </li>
          ))}
        </ul>
      </Container>

      <section className="mb-14 border-y border-border bg-surface/70 py-12 sm:mb-16 sm:py-16">
        <Container maxWidth="5xl" className="space-y-12 lg:space-y-16">
          <Row scene={scenes[3](rtl)}>
            <RowText label={labels.example} block={text.example} />
          </Row>
          <Row scene={scenes[4](rtl)} swap>
            <RowText label={labels.note} block={text.note} />
          </Row>
        </Container>
      </section>

      <Container className="pb-14 sm:pb-16">
        <div className="grid overflow-hidden rounded-xl border border-border bg-surface lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
          <div className="p-6 sm:p-9">
            <h2 className="text-xl font-bold text-foreground sm:text-2xl">{labels.steps}</h2>
            <ol className="mt-6">
              {text.steps.map((step, index) => (
                <li key={step} className="relative flex gap-4 pb-6 last:pb-0">
                  {index < text.steps.length - 1 && (
                    <span aria-hidden className="absolute bottom-0 start-[1.2rem] top-10 w-0.5 bg-brand-500/25" />
                  )}
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand-500 text-lg font-bold text-white">
                    {index + 1}
                  </span>
                  <p className="pt-1.5 text-base leading-7 text-foreground/85 sm:text-lg">{step}</p>
                </li>
              ))}
            </ol>
            <LinkButton href="#tool" size="lg" className="mt-7">
              <ArrowUp size={19} />
              {labels.tryTool}
            </LinkButton>
          </div>
          <div className="flex flex-col border-t border-border lg:border-s lg:border-t-0">
            <SceneFrame>{privacyScene(rtl)}</SceneFrame>
            <div className="flex-1 border-t border-border p-6">
              <p className="flex items-center gap-2 text-lg font-bold text-foreground">
                <ShieldCheck size={21} className="shrink-0 text-green-600 dark:text-green-500" />
                {labels.privacyTitle}
              </p>
              <p className="mt-2 text-base leading-7 text-foreground/70">{labels.privacyText}</p>
            </div>
          </div>
        </div>
      </Container>

      {(locale === "en" || locale === "ar") && (
        <ArticleBanner slug={tool.slug} locale={locale} labels={labels} fallbackScene={scenes[0](rtl)} />
      )}
    </>
  );
}
