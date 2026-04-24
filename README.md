# AI Chat Exporter

AI Chat Exporter is a Manifest V3 Chrome extension that exports the currently open conversation from major AI chat sites into Markdown or JSON.

## Current Scope

- Supports the open conversation on ChatGPT, Gemini, Claude, Perplexity, Microsoft Copilot, and Grok through site-specific extractor modules.
- Exports Markdown with fenced code blocks, links, lists, tables where detectable, inline code, and image references when the page exposes them.
- Exports JSON using a normalized conversation schema that preserves message metadata, raw HTML snapshots, text, Markdown, timestamps, model name when available, and attachment descriptors.
- Provides both a popup workflow and an injected in-page export button.

## Project Structure

- `manifest.json`: Chrome extension manifest and permissions.
- `src/background.js`: background worker used for downloads.
- `src/content.js`: extraction and export runtime on supported pages.
- `src/popup.html`, `src/popup.js`, `src/styles/popup.css`: popup UI.
- `src/extractors/`: per-site extractor implementations.
- `src/exporters/`: normalized model plus Markdown and JSON serializers.
- `src/utils/`: DOM parsing, clipboard, and download helpers.
- `docs/site-test-checklist.md`: manual validation checklist.

## Load In Chrome

1. Open `chrome://extensions`.
2. Enable Developer mode.
3. Click Load unpacked.
4. Select this project folder.
5. Open a supported AI chat conversation.
6. Use either the popup or the injected `Export chat` button.

## Known Limitations

- The current implementation only exports the conversation visible in the currently open page.
- Site selectors are heuristic and will need refinement against live DOM changes.
- Some sites do not expose timestamps, model names, or attachment metadata in stable DOM attributes.
- Attachment export currently references accessible URLs instead of bundling binary files.

## Next Implementation Priorities

1. Refine selectors and metadata extraction against real DOM snapshots for each supported site.
2. Improve Markdown fidelity for nested lists, mixed content blocks, and syntax-highlighted code blocks.
3. Add better site-specific title and model detection.
4. Add persistence for recent exports and user format preferences.