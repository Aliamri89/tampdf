"use client";

import { Mail } from "lucide-react";
import { usePathname } from "next/navigation";
import { LinkButton } from "@/components/ui/button";

/** "Question, bug or idea?" strip above the footer columns. Hidden on the contact page, where it would point to itself. */
export function FooterContact({ locale, text, label }: { locale: string; text: string; label: string }) {
  const href = `/${locale}/contact`;
  if (usePathname() === href) return null;

  return (
    <div className="mb-9 flex flex-col items-start gap-4 rounded-xl border border-border bg-surface p-5 sm:flex-row sm:items-center sm:justify-between sm:gap-8 sm:px-7">
      <p className="text-pretty text-base font-medium leading-7 text-foreground/85 sm:text-lg">{text}</p>
      <LinkButton href={href} size="lg" className="shrink-0">
        <Mail size={19} />
        {label}
      </LinkButton>
    </div>
  );
}
