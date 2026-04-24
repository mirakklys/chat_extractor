const AIChatExporter = (globalThis.AIChatExporter = globalThis.AIChatExporter || {});

class BaseExtractor {
  constructor(site) {
    this.site = site;
  }

  canHandle() {
    return false;
  }

  getConversationTitle() {
    return document.title.replace(/\s+-\s+.*$/, "").trim() || "Untitled Conversation";
  }

  detectModel() {
    const candidate = document.querySelector("[data-testid*='model'], [class*='model'], [aria-label*='model']");
    return candidate?.textContent?.trim() || null;
  }

  getMessageNodes() {
    return [];
  }

  extractRole(node) {
    const label = [
      node.getAttribute("data-message-author-role"),
      node.getAttribute("data-role"),
      node.getAttribute("aria-label"),
      node.textContent,
    ]
      .filter(Boolean)
      .join(" ")
      .toLowerCase();

    if (label.includes("user") || label.includes("you")) {
      return "user";
    }

    if (label.includes("assistant") || label.includes("claude") || label.includes("chatgpt") || label.includes("gemini") || label.includes("copilot") || label.includes("grok")) {
      return "assistant";
    }

    return "unknown";
  }

  extractTimestamp(node) {
    const timeNode = node.querySelector("time");
    return timeNode?.getAttribute("datetime") || timeNode?.textContent?.trim() || null;
  }

  getContentRoot(node) {
    return node;
  }

  extractMessage(node, index) {
    const contentRoot = this.getContentRoot(node);
    const markdown = AIChatExporter.elementToMarkdown(contentRoot);
    const text = contentRoot.innerText.trim();
    return {
      id: `${this.site}-${index + 1}`,
      role: this.extractRole(node),
      markdown,
      text,
      html: contentRoot.innerHTML,
      timestamp: this.extractTimestamp(node),
      model: this.detectModel(),
      attachments: AIChatExporter.collectAttachments(contentRoot),
      metadata: {},
    };
  }

  extractConversation() {
    const nodes = this.getMessageNodes();
    const messages = nodes.map((node, index) => this.extractMessage(node, index)).filter((message) => message.markdown || message.text);
    return {
      site: this.site,
      sourceUrl: window.location.href,
      title: this.getConversationTitle(),
      model: this.detectModel(),
      messages,
      metadata: {
        extractedFrom: window.location.hostname,
      },
    };
  }
}

AIChatExporter.BaseExtractor = BaseExtractor;