const AIChatExporter = (globalThis.AIChatExporter = globalThis.AIChatExporter || {});

class GrokExtractor extends AIChatExporter.BaseExtractor {
  constructor() {
    super("grok");
  }

  canHandle() {
    return window.location.hostname.includes("grok.com") || window.location.pathname.includes("/grok");
  }

  getMessageNodes() {
    return Array.from(
      document.querySelectorAll(
        "[data-testid='conversation-turn'], [data-testid='message'], [class*='message-bubble'], main article"
      )
    );
  }

  getContentRoot(node) {
    return node.querySelector("[class*='markdown'], [class*='message-content'], [data-testid='message-text']") || node;
  }
}

AIChatExporter.GrokExtractor = GrokExtractor;