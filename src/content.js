const AIChatExporter = (globalThis.AIChatExporter = globalThis.AIChatExporter || {});

function getConversationSnapshot() {
  const extractor = AIChatExporter.getExtractorForPage();
  if (!extractor) {
    throw new Error("This page is not supported yet.");
  }

  const rawConversation = extractor.extractConversation();
  if (!rawConversation.messages.length) {
    throw new Error("No messages were detected on the current page.");
  }

  return AIChatExporter.buildConversationExport(rawConversation);
}

function getSerializedExport(format) {
  const conversation = getConversationSnapshot();
  return {
    conversation,
    content:
      format === "json"
        ? AIChatExporter.exportConversationAsJson(conversation)
        : AIChatExporter.exportConversationAsMarkdown(conversation),
  };
}

async function downloadExport(format) {
  const { conversation, content } = getSerializedExport(format);
  const { url, revoke } = AIChatExporter.buildDownloadPayload(
    content,
    format === "json" ? "application/json" : "text/markdown"
  );
  const filename = `${AIChatExporter.sanitizeFilename(conversation.title)}.${format}`;

  await chrome.runtime.sendMessage({
    type: "download-export",
    payload: {
      url,
      filename,
    },
  });

  window.setTimeout(revoke, 1500);
  return { ok: true, format, filename, site: conversation.site };
}

async function copyExport(format) {
  const { conversation, content } = getSerializedExport(format);
  await AIChatExporter.copyText(content);
  return { ok: true, format, site: conversation.site, title: conversation.title };
}

async function runQuickExport() {
  try {
    await copyExport("md");
    const button = document.getElementById("ai-chat-exporter-button");
    if (button) {
      const previousText = button.textContent;
      button.textContent = "Copied Markdown";
      window.setTimeout(() => {
        button.textContent = previousText;
      }, 1800);
    }
  } catch (error) {
    console.error("AI Chat Exporter failed:", error);
  }
}

chrome.runtime.onMessage.addListener((message, _sender, sendResponse) => {
  if (!message || typeof message !== "object") {
    return false;
  }

  if (message.type === "get-page-info") {
    const extractor = AIChatExporter.getExtractorForPage();
    sendResponse({
      supported: Boolean(extractor),
      site: extractor?.site ?? "unsupported",
      title: document.title,
    });
    return false;
  }

  if (message.type === "export-conversation") {
    (async () => {
      try {
        if (message.mode === "download") {
          sendResponse(await downloadExport(message.format));
          return;
        }

        if (message.mode === "copy") {
          sendResponse(await copyExport(message.format));
          return;
        }

        const { conversation, content } = getSerializedExport(message.format);
        sendResponse({ ok: true, conversation, content });
      } catch (error) {
        sendResponse({ ok: false, error: error instanceof Error ? error.message : String(error) });
      }
    })();

    return true;
  }

  return false;
});

if (AIChatExporter.getExtractorForPage()) {
  AIChatExporter.injectExportButton(runQuickExport);
}