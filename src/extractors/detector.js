const AIChatExporter = (globalThis.AIChatExporter = globalThis.AIChatExporter || {});

const extractors = [
  new AIChatExporter.ChatGPTExtractor(),
  new AIChatExporter.GeminiExtractor(),
  new AIChatExporter.ClaudeExtractor(),
  new AIChatExporter.PerplexityExtractor(),
  new AIChatExporter.CopilotExtractor(),
  new AIChatExporter.GrokExtractor(),
];

function getExtractorForPage() {
  return extractors.find((extractor) => extractor.canHandle()) ?? null;
}

AIChatExporter.getExtractorForPage = getExtractorForPage;