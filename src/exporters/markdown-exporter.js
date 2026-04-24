const AIChatExporter = (globalThis.AIChatExporter = globalThis.AIChatExporter || {});

function renderAttachments(attachments) {
  if (!attachments.length) {
    return "";
  }

  return attachments
    .map((attachment) => {
      if (attachment.type === "image") {
        return `![${attachment.label || attachment.filename || "attachment"}](${attachment.url})`;
      }

      return `- Attachment: [${attachment.label || attachment.filename || attachment.url}](${attachment.url})`;
    })
    .join("\n");
}

function exportConversationAsMarkdown(conversation) {
  const header = [
    `# ${conversation.title || "Untitled Conversation"}`,
    "",
    `- Site: ${conversation.site}`,
    `- Source: ${conversation.sourceUrl}`,
    `- Exported: ${conversation.exportedAt}`,
    conversation.model ? `- Model: ${conversation.model}` : null,
    `- Messages: ${conversation.messageCount}`,
    "",
  ]
    .filter(Boolean)
    .join("\n");

  const body = conversation.messages
    .map((message, index) => {
      const title = `## ${index + 1}. ${message.role}`;
      const meta = [
        message.timestamp ? `Timestamp: ${message.timestamp}` : null,
        message.model ? `Model: ${message.model}` : null,
      ]
        .filter(Boolean)
        .join(" | ");
      const attachmentBlock = renderAttachments(message.attachments);

      return [
        title,
        meta ? `${meta}\n` : "",
        message.markdown || message.text || "",
        attachmentBlock,
      ]
        .filter(Boolean)
        .join("\n\n");
    })
    .join("\n\n");

  return `${header}${body ? `\n${body}\n` : "\n"}`;
}

AIChatExporter.exportConversationAsMarkdown = exportConversationAsMarkdown;