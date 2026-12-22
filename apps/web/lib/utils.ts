import { clsx, type ClassValue } from "clsx";

export function cn(...inputs: ClassValue[]) {
  return clsx(inputs);
}

/**
 * "2.1 KB". Wrapped in invisible left-to-right isolates (U+2066, U+2069), or
 * the number and the unit swap places inside Arabic text.
 */
export function formatBytes(bytes: number): string {
  if (bytes === 0) return "0 B";
  const units = ["B", "KB", "MB", "GB"];
  const exponent = Math.min(
    Math.floor(Math.log(bytes) / Math.log(1024)),
    units.length - 1,
  );
  const value = bytes / 1024 ** exponent;
  return `\u2066${exponent === 0 ? value : value.toFixed(1)} ${units[exponent]}\u2069`;
}
