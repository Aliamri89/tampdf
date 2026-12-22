"use client";

import { ArrowUp, Cloud, Plus, Upload } from "lucide-react";
import { useId, useRef, useState } from "react";
import { HighlightedText } from "@/components/home/highlighted-text";
import { t } from "@/i18n/format";
import { useDictionary } from "@/i18n/locale-context";
import { cn, formatBytes } from "@/lib/utils";

const DEFAULT_MAX_SIZE_BYTES = 100 * 1024 * 1024;

/** [".jpg", ".jpeg", ".png"] → ["JPG", "PNG"], shown so visitors know what fits before they pick. */
function formatNames(accept: string[]): string[] {
  const names = accept.map((ext) => ext.replace(".", "").toUpperCase());
  return names.filter((name) => name !== "JPEG" || !names.includes("JPG"));
}

interface FileDropzoneProps {
  accept: string[];
  multiple?: boolean;
  disabled?: boolean;
  onFilesAdded: (files: File[]) => void;
  label: string;
  /** Per-file size cap. Defaults to 100 MB. */
  maxSizeBytes?: number;
  /** Max total files this tool allows at once. Omit for no limit. */
  maxFiles?: number;
  /** Files already added, so the cap applies cumulatively. Required when maxFiles is set. */
  currentCount?: number;
}

export function FileDropzone({
  accept,
  multiple = false,
  disabled = false,
  onFilesAdded,
  label,
  maxSizeBytes = DEFAULT_MAX_SIZE_BYTES,
  maxFiles,
  currentCount = 0,
}: FileDropzoneProps) {
  const dict = useDictionary();
  const [isDragging, setIsDragging] = useState(false);
  const [rejectionMessage, setRejectionMessage] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const inputId = useId();
  // Once a multi-file tool has something in it, the box becomes an "add more"
  // control: same place and look, but shorter so the files below stay in view.
  const hasFiles = multiple && currentCount > 0;

  function handleFiles(fileList: FileList | null) {
    if (!fileList || disabled) return;

    const files = Array.from(fileList);
    const wrongType: File[] = [];
    const tooLarge: File[] = [];
    const accepted: File[] = [];

    for (const file of files) {
      if (!accept.some((ext) => file.name.toLowerCase().endsWith(ext))) {
        wrongType.push(file);
      } else if (file.size > maxSizeBytes) {
        tooLarge.push(file);
      } else {
        accepted.push(file);
      }
    }

    const messages: string[] = [];
    if (wrongType.length === 1) {
      messages.push(t(dict.dropzone.unsupportedType, { name: wrongType[0].name }));
    } else if (wrongType.length > 1) {
      messages.push(t(dict.dropzone.unsupportedTypePlural, { count: wrongType.length }));
    }
    if (tooLarge.length === 1) {
      messages.push(
        t(dict.dropzone.tooLarge, { name: tooLarge[0].name, max: formatBytes(maxSizeBytes) }),
      );
    } else if (tooLarge.length > 1) {
      messages.push(
        t(dict.dropzone.tooLargePlural, { count: tooLarge.length, max: formatBytes(maxSizeBytes) }),
      );
    }

    let withinLimit = accepted;
    if (maxFiles !== undefined) {
      const remaining = Math.max(0, maxFiles - currentCount);
      if (remaining === 0 && accepted.length > 0) {
        messages.push(t(dict.dropzone.maxFilesReached, { max: maxFiles }));
        withinLimit = [];
      } else if (accepted.length > remaining) {
        messages.push(t(dict.dropzone.maxFilesExceeded, { max: maxFiles, added: remaining }));
        withinLimit = accepted.slice(0, remaining);
      }
    }

    setRejectionMessage(messages.length > 0 ? messages.join(" ") : null);

    if (withinLimit.length > 0) onFilesAdded(withinLimit);
  }

  return (
    <div>
      <div
        role="button"
        tabIndex={disabled ? -1 : 0}
        aria-disabled={disabled}
        onClick={() => !disabled && inputRef.current?.click()}
        onKeyDown={(e) => {
          if (!disabled && (e.key === "Enter" || e.key === " ")) {
            e.preventDefault();
            inputRef.current?.click();
          }
        }}
        onDragOver={(e) => {
          e.preventDefault();
          if (!disabled) setIsDragging(true);
        }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={(e) => {
          e.preventDefault();
          setIsDragging(false);
          handleFiles(e.dataTransfer.files);
        }}
        className={cn(
          "group flex cursor-pointer flex-col items-center justify-center rounded-lg border-2 border-dashed px-6 text-center transition-all duration-300 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-400 focus-visible:ring-offset-2 focus-visible:ring-offset-background",
          hasFiles ? "gap-4 py-7" : "min-h-[19rem] gap-5 py-10 sm:min-h-[22rem] sm:py-12",
          isDragging
            ? "scale-[1.01] border-brand-500 bg-brand-50 dark:bg-brand-500/10"
            : "border-foreground/25 bg-surface hover:border-brand-400 hover:bg-[color-mix(in_srgb,var(--brand-500)_3%,var(--surface))]",
          disabled && "pointer-events-none opacity-50",
        )}
      >
        {!hasFiles && (
          <span className="relative flex h-20 w-20 items-center justify-center text-foreground transition-transform duration-300 ease-out group-hover:-translate-y-1 motion-reduce:transform-none">
            <Cloud size={80} strokeWidth={1.4} />
            <ArrowUp size={30} strokeWidth={2.6} className="absolute top-[34px] text-brand-500" />
          </span>
        )}
        <p className={cn("font-bold text-foreground", hasFiles ? "text-base sm:text-lg" : "text-xl sm:text-2xl")}>
          <HighlightedText text={label} highlight={dict.home.heroHighlight} />
        </p>
        <span
          className={cn(
            "inline-flex items-center gap-2.5 rounded-md bg-brand-500 font-bold text-white shadow-lg shadow-brand-500/30 transition-colors group-hover:bg-brand-600",
            hasFiles ? "px-7 py-2.5 text-base" : "px-10 py-3.5 text-lg",
          )}
        >
          {hasFiles ? dict.home.hero.uploadMore : dict.home.hero.uploadButton}
          {hasFiles ? <Plus size={19} strokeWidth={2.6} /> : <Upload size={20} strokeWidth={2.4} />}
        </span>
        {!hasFiles && (
          <span dir="ltr" className="text-sm font-medium text-foreground/50">
            {formatNames(accept).join(" · ")} · ≤ {formatBytes(maxSizeBytes).replace(".0", "")}
          </span>
        )}
        <input
          ref={inputRef}
          id={inputId}
          type="file"
          className="hidden"
          accept={accept.join(",")}
          multiple={multiple}
          disabled={disabled}
          tabIndex={-1}
          onChange={(e) => {
            handleFiles(e.target.files);
            e.target.value = "";
          }}
        />
      </div>
      {rejectionMessage && (
        <p role="alert" className="mt-2 text-base text-red-600">
          {rejectionMessage}
        </p>
      )}
    </div>
  );
}
