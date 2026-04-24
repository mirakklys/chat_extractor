const AIChatExporter = (globalThis.AIChatExporter = globalThis.AIChatExporter || {});

const BUTTON_ID = "ai-chat-exporter-button";

function injectExportButton(onClick) {
  if (document.getElementById(BUTTON_ID)) {
    return;
  }

  const button = document.createElement("button");
  button.id = BUTTON_ID;
  button.type = "button";
  button.textContent = "Export chat";
  button.style.position = "fixed";
  button.style.right = "20px";
  button.style.bottom = "20px";
  button.style.zIndex = "2147483647";
  button.style.padding = "10px 14px";
  button.style.border = "0";
  button.style.borderRadius = "999px";
  button.style.background = "linear-gradient(135deg, #b7521e, #d47a41)";
  button.style.color = "#fffaf2";
  button.style.fontFamily = "Georgia, serif";
  button.style.fontSize = "14px";
  button.style.boxShadow = "0 12px 28px rgba(37, 19, 4, 0.22)";
  button.style.cursor = "pointer";
  button.addEventListener("click", onClick);
  document.documentElement.appendChild(button);
}

AIChatExporter.injectExportButton = injectExportButton;