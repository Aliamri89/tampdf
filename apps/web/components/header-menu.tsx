"use client";

import { ChevronLeft, Menu } from "lucide-react";
import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";
import { Icon } from "@/components/icon";
import { useDictionary } from "@/i18n/locale-context";
import { cn } from "@/lib/utils";

const PAGES = [
  { href: "/blog", key: "blog" },
  { href: "/faq", key: "faq" },
  { href: "/about", key: "aboutUs" },
  { href: "/contact", key: "contactUs" },
] as const;

export interface MenuGroup {
  id: string;
  name: string;
  icon: string;
  tools: { slug: string; name: string; shortName: string; icon: string }[];
}

function accentOf(groupId: string): string {
  return groupId === "image" ? "text-[#2563eb]" : "text-brand-500";
}

/**
 * Menu button with a dropdown that pops open under it. A mouse opens it by
 * hovering the button (and closes it when the pointer leaves the button and
 * the dropdown); touch and keyboard use the button as a normal toggle. It
 * never moves the page.
 *
 * Choosing a tool category (PDF tools, image tools) replaces the dropdown with
 * a separate panel of that category's tools, with a back button. The panel is
 * as wide as a phone's screen and lays the tools out in columns so that all of
 * them fit without scrolling (only a phone held sideways may still need to).
 * Both panels are always in the HTML, so every tool stays a crawlable link.
 */
export function HeaderMenu({ locale, groups }: { locale: string; groups: MenuGroup[] }) {
  const full = useDictionary();
  const dict = full.header.menu;
  const footer = full.footer;
  const [open, setOpen] = useState(false);
  /** The category whose tools panel is showing; null for the main list. */
  const [category, setCategory] = useState<string | null>(null);
  const rootRef = useRef<HTMLDivElement>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const panelId = useId();

  function show() {
    // Always start from the main list, unless it is already open on a category.
    if (!open) setCategory(null);
    setOpen(true);
  }

  /** Switches panel and moves keyboard focus along, since the pressed button is about to be hidden. */
  function openCategory(id: string | null) {
    const focusId = id ? `${panelId}-${id}-back` : `${panelId}-${category}-open`;
    setCategory(id);
    requestAnimationFrame(() => document.getElementById(focusId)?.focus({ preventScroll: true }));
  }

  function cancelClose() {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    closeTimer.current = null;
  }

  function scheduleClose() {
    cancelClose();
    closeTimer.current = setTimeout(() => setOpen(false), 180);
  }

  useEffect(() => cancelClose, []);

  useEffect(() => {
    if (!open) return;
    function onPointerDown(e: PointerEvent) {
      if (rootRef.current && !rootRef.current.contains(e.target as Node)) setOpen(false);
    }
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") setOpen(false);
    }
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  return (
    <div
      ref={rootRef}
      className="relative shrink-0 lg:hidden"
      onPointerEnter={(e) => {
        if (e.pointerType !== "mouse") return;
        cancelClose();
        show();
      }}
      onPointerLeave={(e) => {
        if (e.pointerType === "mouse") scheduleClose();
      }}
    >
      <button
        type="button"
        onClick={() => (open ? setOpen(false) : show())}
        aria-label={dict.open}
        aria-haspopup="true"
        aria-expanded={open}
        aria-controls={panelId}
        className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-border bg-background text-foreground/75 transition-colors hover:bg-surface-muted hover:text-foreground"
      >
        <Menu size={20} />
      </button>

      <div
        id={panelId}
        inert={!open}
        // Fade only: a transform here would become the containing block of the `fixed` panels below.
        className={cn(
          "transition-opacity duration-150 motion-reduce:transition-none",
          open ? "opacity-100" : "pointer-events-none opacity-0",
        )}
      >
        <nav
          aria-label={dict.open}
          hidden={category !== null}
          className="absolute end-0 top-full z-50 mt-2 w-max min-w-[13rem] max-w-[min(90vw,18rem)] rounded-xl border border-border bg-surface p-1.5 shadow-2xl"
        >
          {groups.map((group) => (
            <button
              key={group.id}
              id={`${panelId}-${group.id}-open`}
              type="button"
              onClick={() => openCategory(group.id)}
              aria-haspopup="true"
              aria-controls={`${panelId}-${group.id}`}
              className="flex w-full items-center justify-between gap-4 rounded-lg px-3 py-2.5 text-start text-base font-bold text-foreground transition-colors hover:bg-surface-muted"
            >
              <span className="flex items-center gap-2.5 whitespace-nowrap">
                <Icon name={group.icon} size={18} className={accentOf(group.id)} />
                {group.name}
              </span>
              {/* Points to the side the tools panel extends to: left in English, right in Arabic. */}
              <ChevronLeft size={18} className="shrink-0 rtl:rotate-180" />
            </button>
          ))}

          {/* The site's own pages. Phones have them in the footer only, which keeps this list to the tools. */}
          <div className="mt-1 border-t border-border pt-1 max-md:hidden">
            {PAGES.map((page) => (
              <Link
                key={page.href}
                href={`/${locale}${page.href}`}
                onClick={() => setOpen(false)}
                className="block whitespace-nowrap rounded-lg px-3 py-2 text-[15px] font-medium text-foreground/80 transition-colors hover:bg-surface-muted hover:text-foreground"
              >
                {footer[page.key]}
              </Link>
            ))}
          </div>
        </nav>

        {groups.map((group) => (
          // `fixed` is relative to the header here (its backdrop blur makes it the containing block).
          <nav
            key={group.id}
            id={`${panelId}-${group.id}`}
            aria-label={group.name}
            hidden={category !== group.id}
            className="fixed inset-x-4 top-16 z-50 max-h-[calc(100dvh-5rem)] overflow-y-auto overscroll-contain rounded-xl border border-border bg-surface p-1.5 shadow-2xl sm:start-auto sm:w-[38rem]"
          >
            <button
              id={`${panelId}-${group.id}-back`}
              type="button"
              onClick={() => openCategory(null)}
              className="flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2.5 text-start text-base font-bold text-foreground transition-colors hover:bg-surface-muted"
            >
              <ChevronLeft size={20} className="shrink-0 rtl:rotate-180" />
              <Icon name={group.icon} size={18} className={cn("shrink-0", accentOf(group.id))} />
              {group.name}
            </button>
            <ul className="mt-1 grid grid-cols-2 gap-x-1 border-t border-border pt-1 sm:grid-cols-3">
              {group.tools.map((tool) => (
                <li key={tool.slug}>
                  <Link
                    href={`/${locale}/${tool.slug}`}
                    onClick={() => setOpen(false)}
                    className="flex min-h-10 items-center gap-2 rounded-lg px-2.5 py-1 text-[15px] leading-tight text-foreground/85 transition-colors hover:bg-surface-muted hover:text-foreground"
                  >
                    <Icon
                      name={tool.icon}
                      size={17}
                      strokeWidth={2.1}
                      className={cn("shrink-0", accentOf(group.id))}
                    />
                    <span className="min-w-0 hyphens-auto wrap-anywhere">{tool.shortName}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>
    </div>
  );
}
