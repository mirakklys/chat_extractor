const AIChatExporter = (globalThis.AIChatExporter = globalThis.AIChatExporter || {});

const MESSAGE_SELECTORS = [
  "[data-message-author-role]",
  "article[data-testid^='conversation-turn-']",
  "main article",
];

class ChatGPTExtractor extends AIChatExporter.BaseExtractor {
  constructor() {
    super("chatgpt");
  }

  canHandle() {
    return /chatgpt\.com|chat\.openai\.com/.test(window.location.hostname);
  }

  getMessageNodes() {
    for (const selector of MESSAGE_SELECTORS) {
      const nodes = Array.from(document.querySelectorAll(selector));
      if (nodes.length) {
        return nodes;
      }
    }

    return [];
  }

  getContentRoot(node) {
    return node.querySelector("[class*='markdown'], [data-message-author-role] .prose, .whitespace-pre-wrap") || node;
  }
}

AIChatExporter.ChatGPTExtractor = ChatGPTExtractor;