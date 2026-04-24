const AIChatExporter = (globalThis.AIChatExporter = globalThis.AIChatExporter || {});

class ConversationMessage {
  constructor({ id, role, markdown, text, html, timestamp, model, attachments, metadata }) {
    this.id = id;
    this.role = role;
    this.markdown = markdown;
    this.text = text;
    this.html = html;
    this.timestamp = timestamp ?? null;
    this.model = model ?? null;
    this.attachments = Array.isArray(attachments) ? attachments : [];
    this.metadata = metadata ?? {};
  }
}

class ConversationExport {
  constructor({ id, site, sourceUrl, title, model, exportedAt, messages, metadata }) {
    this.id = id;
    this.site = site;
    this.sourceUrl = sourceUrl;
    this.title = title;
    this.model = model ?? null;
    this.exportedAt = exportedAt;
    this.messages = messages;
    this.messageCount = messages.length;
    this.metadata = metadata ?? {};
  }
}

function buildConversationExport(data) {
  return new ConversationExport({
    ...data,
    id: data.id ?? crypto.randomUUID(),
    exportedAt: data.exportedAt ?? new Date().toISOString(),
    messages: (data.messages ?? []).map((message, index) => {
      return new ConversationMessage({
        id: message.id ?? `${data.site || "chat"}-${index + 1}`,
        role: message.role ?? "unknown",
        markdown: message.markdown ?? "",
        text: message.text ?? "",
        html: message.html ?? "",
        timestamp: message.timestamp ?? null,
        model: message.model ?? data.model ?? null,
        attachments: message.attachments ?? [],
        metadata: message.metadata ?? {},
      });
    }),
  });
}

AIChatExporter.ConversationMessage = ConversationMessage;
AIChatExporter.ConversationExport = ConversationExport;
AIChatExporter.buildConversationExport = buildConversationExport;