const AIChatExporter = (globalThis.AIChatExporter = globalThis.AIChatExporter || {});

class ClaudeExtractor extends AIChatExporter.BaseExtractor {
  constructor() {
    super("claude");
  }

  canHandle() {
    return window.location.hostname.includes("claude.ai");
  }

  getMessageNodes() {
    return Array.from(
      document.querySelectorAll(
        "[data-testid='user-message'], [data-testid='assistant-message'], [class*='font-claude-message'], main section"
      )
    );
  }

  getContentRoot(node) {
    return node.querySelector("[class*='prose'], [class*='whitespace-pre-wrap'], [data-testid='message-content']") || node;
  }
}

AIChatExporter.ClaudeExtractor = ClaudeExtractor;