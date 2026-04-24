const AIChatExporter = (globalThis.AIChatExporter = globalThis.AIChatExporter || {});

class CopilotExtractor extends AIChatExporter.BaseExtractor {
  constructor() {
    super("copilot");
  }

  canHandle() {
    return window.location.hostname.includes("copilot.microsoft.com");
  }

  getMessageNodes() {
    return Array.from(
      document.querySelectorAll(
        "[data-testid='user-message'], [data-testid='assistant-message'], [class*='message-item'], main section"
      )
    );
  }

  getContentRoot(node) {
    return node.querySelector("[class*='markdown'], [class*='content'], [data-testid='message-text']") || node;
  }
}

AIChatExporter.CopilotExtractor = CopilotExtractor;