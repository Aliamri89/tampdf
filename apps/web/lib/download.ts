export function downloadBlob(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  // Never added to the page: analytics scripts watch the page and would see the file name.
  link.click();
  URL.revokeObjectURL(url);
}

export function downloadBytes(
  bytes: Uint8Array,
  filename: string,
  mimeType: string = "application/octet-stream",
) {
  downloadBlob(new Blob([new Uint8Array(bytes)], { type: mimeType }), filename);
}
