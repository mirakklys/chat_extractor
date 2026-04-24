const siteName = document.getElementById("site-name");
const statusText = document.getElementById("status-text");
const buttons = {
  downloadMd: document.getElementById("download-md"),
  downloadJson: document.getElementById("download-json"),
  copyMd: document.getElementById("copy-md"),
  copyJson: document.getElementById("copy-json"),
};

async function getActiveTab() {
  const tabs = await chrome.tabs.query({ active: true, currentWindow: true });
  return tabs[0] ?? null;
}

async function sendToActiveTab(payload) {
  const tab = await getActiveTab();
  if (!tab?.id) {
    throw new Error("No active tab was found.");
  }

  return chrome.tabs.sendMessage(tab.id, payload);
}

function setButtonsDisabled(disabled) {
  Object.values(buttons).forEach((button) => {
    button.disabled = disabled;
  });
}

function updateStatus(message, isError = false) {
  statusText.textContent = message;
  statusText.style.color = isError ? "#8a280f" : "";
}

async function runAction(mode, format) {
  setButtonsDisabled(true);
  updateStatus(`${mode === "copy" ? "Copying" : "Preparing"} ${format.toUpperCase()}...`);

  try {
    const response = await sendToActiveTab({
      type: "export-conversation",
      mode,
      format,
    });

    if (!response?.ok) {
      throw new Error(response?.error || "The page rejected the export request.");
    }

    updateStatus(
      mode === "copy"
        ? `${format.toUpperCase()} copied to the clipboard.`
        : `${format.toUpperCase()} download started.`
    );
  } catch (error) {
    updateStatus(error instanceof Error ? error.message : String(error), true);
  } finally {
    setButtonsDisabled(false);
  }
}

async function initializePopup() {
  setButtonsDisabled(true);

  try {
    const response = await sendToActiveTab({ type: "get-page-info" });
    if (!response?.supported) {
      siteName.textContent = "Unsupported page";
      updateStatus("Open a supported AI chat conversation first.", true);
      return;
    }

    siteName.textContent = response.site;
    updateStatus(`Ready on ${response.title || response.site}.`);
    setButtonsDisabled(false);
  } catch (error) {
    siteName.textContent = "Unavailable";
    updateStatus("The content script is not reachable on this tab.", true);
  }
}

buttons.downloadMd.addEventListener("click", () => runAction("download", "md"));
buttons.downloadJson.addEventListener("click", () => runAction("download", "json"));
buttons.copyMd.addEventListener("click", () => runAction("copy", "md"));
buttons.copyJson.addEventListener("click", () => runAction("copy", "json"));

initializePopup();