# Site Test Checklist

Use this checklist after loading the unpacked extension in Chrome.

## Universal Checks

1. Open a conversation with plain text, lists, links, inline code, and fenced code blocks.
2. Confirm the popup reports the correct site and enables all actions.
3. Confirm the `Export chat` button appears in the page.
4. Copy Markdown and paste it into a Markdown editor.
5. Download Markdown and JSON and verify filenames are sanitized.
6. Confirm the exported JSON includes `site`, `sourceUrl`, `title`, `exportedAt`, `messageCount`, and `messages`.
7. Confirm every exported message has `role`, `markdown`, `text`, `html`, and `attachments` fields.

## ChatGPT

1. Verify user and assistant roles are correct.
2. Verify fenced code blocks preserve their content and language hint when present.
3. Verify answers rendered in Markdown are not duplicated.

## Gemini

1. Verify `user-query` and `model-response` blocks are captured in the right order.
2. Verify tables and rich response sections survive Markdown conversion.

## Claude

1. Verify long assistant responses are exported once, not split incorrectly.
2. Verify quoted content and code blocks remain readable.

## Perplexity

1. Verify answer content excludes sidebar citations that are not part of the answer body when possible.
2. Verify visible links are preserved in Markdown.

## Microsoft Copilot

1. Verify role attribution is correct for both sides of the chat.
2. Verify assistant formatting survives export.

## Grok

1. Verify conversation messages are detected on the active chat page.
2. Verify the injected button does not overlap important page controls.

## Failure Logging Notes

- Record the failing site.
- Record the selector that appears to miss the message container.
- Record whether the failure is role detection, content extraction, timestamps, model detection, or attachments.
- Save a representative DOM snippet before adjusting selectors.