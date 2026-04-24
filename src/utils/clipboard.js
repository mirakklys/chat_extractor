const AIChatExporter = (globalThis.AIChatExporter = globalThis.AIChatExporter || {});

async function copyText(text) {
  await navigator.clipboard.writeText(text);
}

AIChatExporter.copyText = copyText;