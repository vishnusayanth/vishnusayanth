import { escapeHtml, safeHref } from "./api.js";

function renderInline(text) {
  let out = escapeHtml(text);

  // Inline code
  out = out.replace(
    /`([^`]+)`/g,
    (_, code) =>
      `<code class="rounded px-1.5 py-0.5 text-xs code-font text-cyanAccent" style="background-color: var(--bg-code)">${code}</code>`
  );

  // Links [label](url)
  out = out.replace(/\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)/g, (_, label, url) => {
    const href = escapeHtml(safeHref(url));
    return `<a href="${href}" target="_blank" rel="noopener noreferrer" class="text-accentHover underline hover:opacity-80">${label}</a>`;
  });

  // Bold **text**
  out = out.replace(
    /\*\*([^*]+)\*\*/g,
    '<strong class="font-semibold text-ink">$1</strong>'
  );

  // Italic *text*
  out = out.replace(/(?<!\*)\*([^*]+)\*(?!\*)/g, '<em class="italic">$1</em>');

  return out;
}

/**
 * Minimal, XSS-safe Markdown-to-HTML renderer for ChatWidget assistant messages.
 * Escapes all raw HTML before formatting headings, lists, code blocks, quotes, and tables.
 */
export function renderMarkdown(source) {
  const text = String(source ?? "").replace(/\r\n/g, "\n");
  const lines = text.split("\n");
  const html = [];
  let i = 0;

  while (i < lines.length) {
    const line = lines[i];

    // Fenced code block
    if (/^```/.test(line.trim())) {
      const codeLines = [];
      i += 1;
      while (i < lines.length && !/^```/.test(lines[i].trim())) {
        codeLines.push(lines[i]);
        i += 1;
      }
      i += 1; // skip closing fence
      html.push(
        `<pre class="my-2"><code class="block rounded-xl px-3 py-2 my-2 text-xs overflow-x-auto code-font text-ink" style="background-color: var(--bg-code)">${escapeHtml(
          codeLines.join("\n")
        )}</code></pre>`
      );
      continue;
    }

    // Blank line
    if (!line.trim()) {
      i += 1;
      continue;
    }

    // Horizontal rule
    if (/^(\*{3,}|-{3,}|_{3,})$/.test(line.trim())) {
      html.push('<hr class="border-hairline my-3" />');
      i += 1;
      continue;
    }

    // Headings
    const headingMatch = line.match(/^(#{1,3})\s+(.*)$/);
    if (headingMatch) {
      const level = headingMatch[1].length;
      const cls =
        level === 1
          ? "text-lg font-bold text-ink mt-3 mb-1.5 first:mt-0"
          : level === 2
            ? "text-base font-bold text-ink mt-3 mb-1.5 first:mt-0"
            : "text-sm font-bold text-ink mt-2.5 mb-1 first:mt-0";
      html.push(`<h${level} class="${cls}">${renderInline(headingMatch[2])}</h${level}>`);
      i += 1;
      continue;
    }

    // Blockquote
    if (/^>\s?/.test(line)) {
      const quoteLines = [];
      while (i < lines.length && /^>\s?/.test(lines[i])) {
        quoteLines.push(lines[i].replace(/^>\s?/, ""));
        i += 1;
      }
      html.push(
        `<blockquote class="border-l-2 border-accent pl-3 my-2 text-inkSecondary italic">${quoteLines
          .map(renderInline)
          .join("<br />")}</blockquote>`
      );
      continue;
    }

    // Unordered list
    if (/^\s*[-*+]\s+/.test(line)) {
      const items = [];
      while (i < lines.length && /^\s*[-*+]\s+/.test(lines[i])) {
        items.push(
          `<li class="pl-0.5">${renderInline(lines[i].replace(/^\s*[-*+]\s+/, ""))}</li>`
        );
        i += 1;
      }
      html.push(
        `<ul class="list-disc list-outside ml-4 mb-2 space-y-1">${items.join("")}</ul>`
      );
      continue;
    }

    // Ordered list
    if (/^\s*\d+\.\s+/.test(line)) {
      const items = [];
      while (i < lines.length && /^\s*\d+\.\s+/.test(lines[i])) {
        items.push(
          `<li class="pl-0.5">${renderInline(lines[i].replace(/^\s*\d+\.\s+/, ""))}</li>`
        );
        i += 1;
      }
      html.push(
        `<ol class="list-decimal list-outside ml-4 mb-2 space-y-1">${items.join("")}</ol>`
      );
      continue;
    }

    // Markdown table
    if (
      line.includes("|") &&
      i + 1 < lines.length &&
      /^\s*\|?[\s:-]+\|[\s|:-]*$/.test(lines[i + 1])
    ) {
      const parseRow = (row) =>
        row
          .trim()
          .replace(/^\|/, "")
          .replace(/\|$/, "")
          .split("|")
          .map((c) => c.trim());
      const headers = parseRow(line);
      i += 2;
      const bodyRows = [];
      while (i < lines.length && lines[i].includes("|") && lines[i].trim()) {
        bodyRows.push(parseRow(lines[i]));
        i += 1;
      }
      html.push(
        `<div class="overflow-x-auto my-2"><table class="text-xs border-collapse w-full"><thead><tr>${headers
          .map(
            (h) =>
              `<th class="border border-hairline px-2 py-1 bg-subtle text-left font-semibold text-ink">${renderInline(
                h
              )}</th>`
          )
          .join("")}</tr></thead><tbody>${bodyRows
          .map(
            (r) =>
              `<tr>${r
                .map(
                  (c) =>
                    `<td class="border border-hairline px-2 py-1">${renderInline(c)}</td>`
                )
                .join("")}</tr>`
          )
          .join("")}</tbody></table></div>`
      );
      continue;
    }

    // Paragraph
    const paraLines = [];
    while (
      i < lines.length &&
      lines[i].trim() &&
      !/^(```|#{1,3}\s|>\s?|\s*[-*+]\s+|\s*\d+\.\s+|(\*{3,}|-{3,}|_{3,})$)/.test(lines[i])
    ) {
      paraLines.push(lines[i]);
      i += 1;
    }
    html.push(
      `<p class="mb-2 last:mb-0">${paraLines.map(renderInline).join("<br />")}</p>`
    );
  }

  return html.join("");
}
