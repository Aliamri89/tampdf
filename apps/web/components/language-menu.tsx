"use client";

import { Check, ChevronDown, Globe } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { languageMenuOptions, localeNativeNames, type Locale } from "@tampdf/config";
import { useDictionary } from "@/i18n/locale-context";
import { cn } from "@/lib/utils";

/**
 * Header language control: a button showing the current language, opening a
 * dropdown grid of every language in `languageMenuOptions`. Every entry is
 * a real `<Link>` to a real, fully-dictionaried locale — picking any of
 * them actually changes the site's language, not just the URL.
 *
 * The dropdown is a `position: absolute` overlay, deliberately never part
 * of the page's normal flow: opening/closing it, or switching language,
 * must never change the header's height or move anything below it (the
 * homepage's tool picker in particular) — unlike the tool picker's own
 * panel, which is *supposed* to push the page down when it grows.
 *
 * The trigger button and the dropdown panel are deliberately independent:
 * the button has no width utility, so it always shrinks to fit the current
 * language's name (see `shrink-0`/`whitespace-nowrap` below) regardless of
 * how wide the panel is or how many options it lists.
 */
export function LanguageMenu({
  locale,
  placement = "bottom",
  compact = false,
}: {
  locale: Locale;
  /** Which side of the button the dropdown opens on ("top" for controls at the bottom of the page). */
  placement?: "bottom" | "top";
  /** For the header: matches its other buttons, and shows only the globe on small screens. */
  compact?: boolean;
}) {
  const pathname = usePathname();
  const dict = useDictionary();
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);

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

  const restOfPath = pathname.slice(locale.length + 1);

  return (
    <div ref={rootRef} className="relative shrink-0">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-haspopup="true"
        aria-expanded={open}
        aria-label={dict.header.languageMenu.ariaLabel}
        className={cn(
          "inline-flex w-fit shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg border border-border text-sm font-medium text-foreground/70 transition-colors hover:border-brand-300 hover:text-foreground",
          compact ? "h-10 min-w-10 justify-center sm:px-3" : "h-10 px-3.5",
        )}
      >
        <Globe size={compact ? 18 : 15} className="shrink-0" />
        <span className={cn(compact && "hidden sm:inline")}>{localeNativeNames[locale]}</span>
        <ChevronDown
          size={14}
          className={cn("shrink-0 transition-transform", compact && "hidden sm:block", open && "rotate-180")}
        />
      </button>

      {open && (
        <div
          className={cn(
            "absolute end-0 z-50 max-h-[60vh] w-[min(92vw,20rem)] overflow-y-auto rounded-2xl border border-border bg-surface p-2 shadow-xl sm:w-[26rem] lg:max-h-none lg:w-[30rem] lg:overflow-visible",
            placement === "top" ? "bottom-full mb-2" : "top-full mt-2",
            // On a phone the button is not at the screen's edge, so span the header's width instead.
            compact && "max-sm:fixed max-sm:inset-x-4 max-sm:top-16 max-sm:w-auto",
          )}
          role="menu"
        >
          <div className="grid grid-cols-2 gap-1 sm:grid-cols-3">
            {languageMenuOptions.map((option) => {
              const isCurrent = option.code === locale;

              return (
                <Link
                  key={option.code}
                  href={`/${option.code}${restOfPath}`}
                  role="menuitem"
                  onClick={() => setOpen(false)}
                  aria-current={isCurrent ? "true" : undefined}
                  className={cn(
                    "flex items-center justify-between gap-2 rounded-xl px-3 py-2 text-sm transition-colors",
                    isCurrent
                      ? "bg-brand-50 font-semibold text-brand-600 dark:bg-brand-500/10 dark:text-brand-400"
                      : "text-foreground/75 hover:bg-surface-muted hover:text-foreground",
                  )}
                >
                  {option.name}
                  {isCurrent && <Check size={15} className="shrink-0" />}
                </Link>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
