const AIChatExporter = (globalThis.AIChatExporter = globalThis.AIChatExporter || {});

function exportConversationAsJson(conversation) {
  return JSON.stringify(conversation, null, 2);
}

AIChatExporter.exportConversationAsJson = exportConversationAsJson;