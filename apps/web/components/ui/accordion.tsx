import { ChevronDown } from "lucide-react";

export function AccordionItem({
  question,
  children,
  defaultOpen,
}: {
  question: string;
  children: React.ReactNode;
  defaultOpen?: boolean;
}) {
  return (
    <details
      className="group rounded-xl border border-border bg-surface open:bg-surface-muted"
      open={defaultOpen}
    >
      <summary className="flex cursor-pointer list-none items-center justify-between gap-4 rounded-xl px-5 py-4 text-base font-semibold marker:content-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-400 focus-visible:ring-offset-2 focus-visible:ring-offset-background">
        {question}
        <ChevronDown
          size={18}
          className="shrink-0 text-foreground/50 transition-transform group-open:rotate-180"
        />
      </summary>
      <div className="px-5 pb-5 text-base leading-7 text-foreground/75">
        {children}
      </div>
    </details>
  );
}
