const AIChatExporter = (globalThis.AIChatExporter = globalThis.AIChatExporter || {});

class GeminiExtractor extends AIChatExporter.BaseExtractor {
  constructor() {
    super("gemini");
  }

  canHandle() {
    return window.location.hostname.includes("gemini.google.com");
  }

  getMessageNodes() {
    return Array.from(
      document.querySelectorAll(
        "user-query, model-response, [data-test-id='conversation-turn'], [class*='conversation-turn']"
      )
    );
  }

  extractRole(node) {
    if (node.tagName.toLowerCase() === "user-query") {
      return "user";
    }

    if (node.tagName.toLowerCase() === "model-response") {
      return "assistant";
    }

    return super.extractRole(node);
  }

  getContentRoot(node) {
    return node.querySelector("message-content, .response-container, .query-text") || node;
  }
}

AIChatExporter.GeminiExtractor = GeminiExtractor;