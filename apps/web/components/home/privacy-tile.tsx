import { Check } from "lucide-react";
import { SceneFrame } from "@/components/tools/guide/scene-kit";
import { privacyScene } from "@/components/tools/guide/tool-scenes";
import type { Dictionary } from "@/i18n/dictionaries";

/**
 * Closes the last row of the homepage's tool grid with the point that matters
 * most about the site. It adapts to its own width (container queries): the
 * drawing with text beside it when wide, the drawing over one line when it is
 * the size of a single card.
 */
export function PrivacyTile({ dict, rtl }: { dict: Dictionary; rtl: boolean }) {
  const { devices, fast, secure } = dict.home.features;

  return (
    <div className="@container h-full">
      <div className="flex h-full flex-col overflow-hidden rounded-xl border border-home-border bg-home-card shadow-sm @md:flex-row">
        {/* The drawing fills whatever room is left, so it never makes the row taller than the cards. */}
        <div className="relative min-h-0 flex-1 @md:max-w-[42%]">
          <SceneFrame className="absolute inset-0 !h-full">{privacyScene(rtl)}</SceneFrame>
        </div>
        <div className="flex flex-col justify-center p-3 text-center @md:flex-1 @md:p-6 @md:text-start">
          <p className="line-clamp-3 text-balance text-sm font-bold leading-snug text-foreground @md:text-lg @xl:text-xl @xl:leading-relaxed">
            {dict.footer.privacyNote}
          </p>
          <ul className="mt-3 hidden flex-wrap gap-x-5 gap-y-1.5 @xl:flex">
            {[secure, fast, devices].map((label) => (
              <li key={label} className="flex items-center gap-1.5 text-[15px] text-foreground/75">
                <Check size={17} strokeWidth={3} className="text-green-600 dark:text-green-500" />
                {label}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
