const AIChatExporter = (globalThis.AIChatExporter = globalThis.AIChatExporter || {});

function buildDownloadPayload(content, mimeType) {
  const blob = new Blob([content], { type: mimeType });
  return {
    url: URL.createObjectURL(blob),
    revoke() {
      URL.revokeObjectURL(this.url);
    },
  };
}

function sanitizeFilename(name) {
  return (name || "conversation")
    .replace(/[<>:"/\\|?*]+/g, "-")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "")
    .toLowerCase();
}

AIChatExporter.buildDownloadPayload = buildDownloadPayload;
AIChatExporter.sanitizeFilename = sanitizeFilename;