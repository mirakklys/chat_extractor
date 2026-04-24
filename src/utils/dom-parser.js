const AIChatExporter = (globalThis.AIChatExporter = globalThis.AIChatExporter || {});

function escapeMarkdownText(value) {
  return value.replace(/\\/g, "\\\\").replace(/([*_`~])/g, "\\$1");
}

function collapseWhitespace(value) {
  return value.replace(/\u00a0/g, " ").replace(/[ \t]+\n/g, "\n").replace(/\n{3,}/g, "\n\n");
}

function renderNodeToMarkdown(node, depth = 0) {
  if (!node) {
    return "";
  }

  if (node.nodeType === Node.TEXT_NODE) {
    return escapeMarkdownText(node.textContent || "");
  }

  if (node.nodeType !== Node.ELEMENT_NODE) {
    return "";
  }

  const element = node;
  const tagName = element.tagName.toLowerCase();
  const childMarkdown = () => Array.from(element.childNodes).map((child) => renderNodeToMarkdown(child, depth + 1)).join("");

  if (tagName === "br") {
    return "\n";
  }

  if (tagName === "pre") {
    const code = element.querySelector("code");
    const language =
      code?.dataset?.language ||
      Array.from(code?.classList || []).find((className) => className.startsWith("language-"))?.replace("language-", "") ||
      "";
    const content = (code?.innerText || element.innerText || "").replace(/\n$/, "");
    return `\n\n\0${language ? language : ""}\n${content}\n\0\n\n`.replace(/\0/g, "```");
  }

  if (tagName === "code") {
    return `\`${(element.textContent || "").replace(/`/g, "\\`")}\``;
  }

  if (tagName === "strong" || tagName === "b") {
    return `**${childMarkdown()}**`;
  }

  if (tagName === "em" || tagName === "i") {
    return `*${childMarkdown()}*`;
  }

  if (tagName === "a") {
    const href = element.getAttribute("href") || "";
    const label = childMarkdown() || href;
    return href ? `[${label}](${href})` : label;
  }

  if (tagName === "img") {
    const src = element.getAttribute("src") || "";
    const alt = element.getAttribute("alt") || "image";
    return src ? `![${alt}](${src})` : "";
  }

  if (tagName === "ul") {
    return `\n${Array.from(element.children)
      .map((child) => `${"  ".repeat(depth)}- ${renderNodeToMarkdown(child, depth + 1).trim()}`)
      .join("\n")}\n`;
  }

  if (tagName === "ol") {
    return `\n${Array.from(element.children)
      .map((child, index) => `${"  ".repeat(depth)}${index + 1}. ${renderNodeToMarkdown(child, depth + 1).trim()}`)
      .join("\n")}\n`;
  }

  if (tagName === "li") {
    return childMarkdown();
  }

  if (tagName === "blockquote") {
    return `\n${childMarkdown()
      .trim()
      .split("\n")
      .map((line) => `> ${line}`)
      .join("\n")}\n`;
  }

  if (tagName === "table") {
    const rows = Array.from(element.querySelectorAll("tr")).map((row) =>
      Array.from(row.children).map((cell) => cell.innerText.trim())
    );
    if (!rows.length) {
      return "";
    }

    const [header, ...rest] = rows;
    const separator = header.map(() => "---");
    const lines = [header, separator, ...rest].map((cells) => `| ${cells.join(" | ")} |`);
    return `\n${lines.join("\n")}\n`;
  }

  if (["p", "div", "section", "article", "main"].includes(tagName)) {
    return `${childMarkdown()}\n\n`;
  }

  return childMarkdown();
}

function elementToMarkdown(element) {
  return collapseWhitespace(renderNodeToMarkdown(element).trim());
}

function collectAttachments(container) {
  return Array.from(container.querySelectorAll("img[src], a[href]"))
    .map((node) => {
      if (node.tagName.toLowerCase() === "img") {
        return {
          type: "image",
          url: node.getAttribute("src"),
          label: node.getAttribute("alt") || null,
          filename: null,
        };
      }

      const href = node.getAttribute("href");
      if (!href || href.startsWith("#")) {
        return null;
      }

      return {
        type: "link",
        url: href,
        label: node.textContent?.trim() || href,
        filename: null,
      };
    })
    .filter(Boolean);
}

AIChatExporter.elementToMarkdown = elementToMarkdown;
AIChatExporter.collectAttachments = collectAttachments;