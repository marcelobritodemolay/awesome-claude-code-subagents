/**
 * Lightweight markdown-to-HTML formatter for chat messages.
 * Handles: headings, bold, italic, inline code, code blocks, tables, lists.
 * Sanitizes output to prevent XSS (no raw HTML passthrough from user input).
 */

function escape(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function inlineFormat(line: string): string {
  return line
    .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
    .replace(/__(.+?)__/g, "<strong>$1</strong>")
    .replace(/\*(.+?)\*/g, "<em>$1</em>")
    .replace(/_(.+?)_/g, "<em>$1</em>")
    .replace(/`([^`]+)`/g, "<code>$1</code>");
}

export function formatMessage(raw: string): string {
  if (!raw.trim()) return "";

  const lines = raw.split("\n");
  const output: string[] = [];
  let inCode = false;
  let codeBuffer: string[] = [];
  let inTable = false;
  let tableBuffer: string[] = [];
  let listBuffer: string[] = [];
  let listType: "ul" | "ol" | null = null;

  const flushList = () => {
    if (listBuffer.length > 0) {
      const tag = listType === "ol" ? "ol" : "ul";
      output.push(`<${tag}>${listBuffer.join("")}</${tag}>`);
      listBuffer = [];
      listType = null;
    }
  };

  const flushTable = () => {
    if (tableBuffer.length === 0) return;
    inTable = false;
    const rows = tableBuffer.filter((r) => !/^\s*\|[-:\s|]+\|\s*$/.test(r));
    const html = rows
      .map((row, i) => {
        const cells = row
          .split("|")
          .slice(1, -1)
          .map((c) => escape(c.trim()));
        const tag = i === 0 ? "th" : "td";
        return `<tr>${cells.map((c) => `<${tag}>${inlineFormat(c)}</${tag}>`).join("")}</tr>`;
      })
      .join("");
    output.push(`<table><tbody>${html}</tbody></table>`);
    tableBuffer = [];
  };

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];

    // Code blocks
    if (line.startsWith("```")) {
      if (!inCode) {
        flushList();
        flushTable();
        inCode = true;
        codeBuffer = [];
      } else {
        inCode = false;
        output.push(`<pre><code>${escape(codeBuffer.join("\n"))}</code></pre>`);
        codeBuffer = [];
      }
      continue;
    }
    if (inCode) {
      codeBuffer.push(line);
      continue;
    }

    // Tables
    if (line.trim().startsWith("|")) {
      flushList();
      inTable = true;
      tableBuffer.push(line);
      continue;
    }
    if (inTable) {
      flushTable();
    }

    // Headings
    if (line.startsWith("### ")) {
      flushList();
      output.push(`<h3>${inlineFormat(escape(line.slice(4)))}</h3>`);
      continue;
    }
    if (line.startsWith("## ")) {
      flushList();
      output.push(`<h3>${inlineFormat(escape(line.slice(3)))}</h3>`);
      continue;
    }
    if (line.startsWith("# ")) {
      flushList();
      output.push(`<h3>${inlineFormat(escape(line.slice(2)))}</h3>`);
      continue;
    }

    // Horizontal rule
    if (/^[-*_]{3,}$/.test(line.trim())) {
      flushList();
      output.push("<hr />");
      continue;
    }

    // Unordered list
    const ulMatch = line.match(/^(\s*)[-*+] (.+)/);
    if (ulMatch) {
      if (listType !== "ul") {
        flushList();
        listType = "ul";
      }
      listBuffer.push(`<li>${inlineFormat(escape(ulMatch[2]))}</li>`);
      continue;
    }

    // Ordered list
    const olMatch = line.match(/^\d+\. (.+)/);
    if (olMatch) {
      if (listType !== "ol") {
        flushList();
        listType = "ol";
      }
      listBuffer.push(`<li>${inlineFormat(escape(olMatch[1]))}</li>`);
      continue;
    }

    // Empty line = paragraph break
    if (line.trim() === "") {
      flushList();
      output.push("<br />");
      continue;
    }

    // Regular paragraph line
    flushList();
    output.push(`<p>${inlineFormat(escape(line))}</p>`);
  }

  flushList();
  flushTable();
  if (inCode && codeBuffer.length > 0) {
    output.push(`<pre><code>${escape(codeBuffer.join("\n"))}</code></pre>`);
  }

  // Clean up consecutive <br /> tags
  return output.join("").replace(/(<br \/>)+/g, "<br />");
}
