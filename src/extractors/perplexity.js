const AIChatExporter = (globalThis.AIChatExporter = globalThis.AIChatExporter || {});

class PerplexityExtractor extends AIChatExporter.BaseExtractor {
  constructor() {
    super("perplexity");
  }

  canHandle() {
    return window.location.hostname.includes("perplexity.ai");
  }

  getMessageNodes() {
    return Array.from(
      document.querySelectorAll(
        "[data-testid='user-message'], [data-testid='answer'], [class*='thread-message'], main article"
      )
    );
  }

  getContentRoot(node) {
    return node.querySelector("[class*='prose'], [class*='markdown'], [data-testid='answer-content']") || node;
  }
}

AIChatExporter.PerplexityExtractor = PerplexityExtractor;