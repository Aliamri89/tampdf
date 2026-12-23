"use client";

import Link from "next/link";
import { useState, type CSSProperties, type ReactNode } from "react";
import { isFormatIcon } from "@/components/format-icon";
import { Icon } from "@/components/icon";
import { useDictionary } from "@/i18n/locale-context";
import { HOME_GROUP_ORDER, homeGroupOf, type HomeGroupId } from "@/lib/home-groups";
import { cn } from "@/lib/utils";

export interface GridTool {
  slug: string;
  name: string;
  icon: string;
  category: CategoryId;
}

type CategoryId = "pdf" | "image";

/** How many columns are free after `count` cards, for each of the grid's column counts below. */
function fillerSpans(count: number): CSSProperties {
  return Object.fromEntries(
    [2, 3, 4, 5].map((columns) => [`--span-${columns}`, columns - (count % columns)]),
  ) as CSSProperties;
}

type Filter = "all" | HomeGroupId | "image";

/**
 * Square tool cards with a filter-chip bar. Every card is a real link and all
 * of them are in the server-rendered HTML (the default filter is "All"), so
 * the tools stay crawlable; filtering only hides the rest afterwards. "All"
 * lists the PDF tools and the image tools under their own headings; every
 * other chip shows one plain grid.
 *
 * Icon colour is fixed per category (PDF tools red, image tools blue) and
 * does not depend on the theme.
 */
export function ToolsGrid({
  locale,
  tools,
  categories,
  filler,
}: {
  locale: string;
  tools: GridTool[];
  /** The two categories in display order, with their localised names. */
  categories: { id: CategoryId; name: string }[];
  /** Shown after the last card of the full list, stretched over whatever is left of that row. */
  filler?: ReactNode;
}) {
  const dict = useDictionary().home;
  const [filter, setFilter] = useState<Filter>("all");

  const filters: Filter[] = ["all", ...HOME_GROUP_ORDER, "image"];
  const imageLabel = categories.find((category) => category.id === "image")?.name;
  const inCategory = (id: CategoryId) => tools.filter((tool) => tool.category === id);

  return (
    <div>
      <div
        role="tablist"
        aria-label={dict.moreTools}
        className="flex flex-wrap items-center justify-center gap-2"
      >
        {filters.map((id) => {
          const active = filter === id;
          const isImageChip = id === "image";
          return (
            <button
              key={id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setFilter(id)}
              className={cn(
                "rounded-full border px-5 py-2 text-[15px] font-medium transition-colors",
                active
                  ? isImageChip
                    ? "border-[#2563eb] bg-[#2563eb] text-white"
                    : "border-brand-500 bg-brand-500 text-white"
                  : isImageChip
                    ? "border-home-border bg-home-card text-foreground/70 hover:text-foreground"
                    : "border-home-border bg-home-card text-foreground/70 hover:text-foreground",
              )}
            >
              {id === "image" ? imageLabel : dict.groups[id]}
            </button>
          );
        })}
      </div>

      {filter === "all" ? (
        categories.map((category, index) => (
          // The ids are the targets of the breadcrumb and footer links (`#pdf`, `#image`).
          <section key={category.id} id={category.id} className={cn("scroll-mt-24", index === 0 ? "mt-8" : "mt-12")}>
            <h3 className="flex items-center gap-3 text-xl font-bold text-foreground sm:text-2xl">
              <span
                aria-hidden
                className={cn("h-7 w-1.5 rounded-full", category.id === "image" ? "bg-[#2563eb]" : "bg-[#ed0a0a]")}
              />
              {category.name}
            </h3>
            <ToolList
              locale={locale}
              tools={inCategory(category.id)}
              filler={index === categories.length - 1 ? filler : undefined}
              className="mt-5"
            />
          </section>
        ))
      ) : (
        <ToolList
          locale={locale}
          tools={filter === "image" ? inCategory("image") : tools.filter((tool) => homeGroupOf(tool.slug) === filter)}
          className="mt-7"
        />
      )}
    </div>
  );
}

function ToolList({
  locale,
  tools,
  filler,
  className,
}: {
  locale: string;
  tools: GridTool[];
  filler?: ReactNode;
  className?: string;
}) {
  return (
    <ul className={cn("grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 md:grid-cols-4 lg:grid-cols-5", className)}>
      {tools.map((tool) => {
        const isImageTool = tool.category === "image";
        return (
          <li key={tool.slug}>
            <Link
              href={`/${locale}/${tool.slug}`}
              className={cn(
                "group flex aspect-square flex-col items-center justify-center gap-3 rounded-xl border border-home-border bg-home-card p-3 text-center shadow-sm outline-none transition-all duration-200 hover:-translate-y-1.5 hover:shadow-xl focus-visible:-translate-y-1.5 focus-visible:shadow-xl",
                // Hover only lifts the card; the coloured border stays for keyboard focus.
                isImageTool ? "focus-visible:border-[#2563eb]" : "focus-visible:border-[#ed0a0a]",
              )}
            >
              <span
                className={cn(
                  "flex h-16 w-16 items-center justify-center rounded-md text-white shadow-md transition-transform duration-200 group-hover:scale-110 group-focus-visible:scale-110 sm:h-[4.5rem] sm:w-[4.5rem]",
                  isImageTool
                    ? "bg-[#2563eb] shadow-[#2563eb]/25"
                    : "bg-[#ed0a0a] shadow-[#ed0a0a]/25",
                )}
              >
                <Icon name={tool.icon} size={isFormatIcon(tool.icon) ? 42 : 34} strokeWidth={2} />
              </span>
              <span className="line-clamp-2 text-balance text-base font-semibold leading-snug text-foreground sm:text-lg">
                {tool.name}
              </span>
            </Link>
          </li>
        );
      })}
      {filler && (
        <li
          style={fillerSpans(tools.length)}
          className="[grid-column:span_var(--span-2)] sm:[grid-column:span_var(--span-3)] md:[grid-column:span_var(--span-4)] lg:[grid-column:span_var(--span-5)]"
        >
          {filler}
        </li>
      )}
    </ul>
  );
}
