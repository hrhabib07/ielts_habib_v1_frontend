/**
 * Minimal markdown → HTML for blog bodies (no dependency).
 * Supports: paragraphs, ##/### headings elsewhere, ul/ol, tables, bold, italic, links, inline code.
 */

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function inline(text: string): string {
  let s = escapeHtml(text);
  s = s.replace(
    /\[([^\]]+)\]\(([^)]+)\)/g,
    (_m, label: string, href: string) =>
      `<a href="${href.replace(/"/g, "")}">${label}</a>`,
  );
  s = s.replace(/`([^`]+)`/g, "<code>$1</code>");
  s = s.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
  s = s.replace(/\*([^*]+)\*/g, "<em>$1</em>");
  return s;
}

function renderTable(rows: string[]): string {
  if (rows.length < 2) return rows.map((r) => `<p>${inline(r)}</p>`).join("");
  const parseRow = (row: string): string[] =>
    row
      .trim()
      .replace(/^\|/, "")
      .replace(/\|$/, "")
      .split("|")
      .map((c) => c.trim());

  const headerSource = rows[0];
  if (!headerSource) return rows.map((r) => `<p>${inline(r)}</p>`).join("");
  const header = parseRow(headerSource);
  const bodyRows = rows.slice(2).map(parseRow);
  const thead = `<thead><tr>${header.map((c) => `<th>${inline(c)}</th>`).join("")}</tr></thead>`;
  const tbody = `<tbody>${bodyRows
    .map((cells) => `<tr>${cells.map((c) => `<td>${inline(c)}</td>`).join("")}</tr>`)
    .join("")}</tbody>`;
  return `<div class="overflow-x-auto"><table>${thead}${tbody}</table></div>`;
}

/** Convert a markdown block (no leading ## heading) into HTML. */
export function markdownBlockToHtml(md: string): string {
  const lines = md.replace(/\r\n/g, "\n").split("\n");
  const out: string[] = [];
  let i = 0;

  while (i < lines.length) {
    const line = lines[i];
    if (line === undefined) break;

    if (!line.trim()) {
      i += 1;
      continue;
    }

    if (line.trim().startsWith("|")) {
      const tableLines: string[] = [];
      while (i < lines.length) {
        const row = lines[i];
        if (row === undefined || !row.trim().startsWith("|")) break;
        tableLines.push(row);
        i += 1;
      }
      out.push(renderTable(tableLines));
      continue;
    }

    const ulMatch = line.match(/^[-*] (.+)$/);
    if (ulMatch) {
      const items: string[] = [];
      while (i < lines.length) {
        const row = lines[i];
        const m = row?.match(/^[-*] (.+)$/);
        const item = m?.[1];
        if (!m || item === undefined) break;
        items.push(`<li>${inline(item)}</li>`);
        i += 1;
      }
      out.push(`<ul>${items.join("")}</ul>`);
      continue;
    }

    const olMatch = line.match(/^\d+\. (.+)$/);
    if (olMatch) {
      const items: string[] = [];
      while (i < lines.length) {
        const row = lines[i];
        const m = row?.match(/^\d+\. (.+)$/);
        const item = m?.[1];
        if (!m || item === undefined) break;
        items.push(`<li>${inline(item)}</li>`);
        i += 1;
      }
      out.push(`<ol>${items.join("")}</ol>`);
      continue;
    }

    if (line.startsWith("### ")) {
      out.push(`<h3>${inline(line.slice(4))}</h3>`);
      i += 1;
      continue;
    }

    const para: string[] = [line];
    i += 1;
    while (i < lines.length) {
      const row = lines[i];
      if (
        row === undefined ||
        !row.trim() ||
        row.startsWith("#") ||
        row.trim().startsWith("|") ||
        /^[-*] /.test(row) ||
        /^\d+\. /.test(row)
      ) {
        break;
      }
      para.push(row);
      i += 1;
    }
    out.push(`<p>${inline(para.join(" "))}</p>`);
  }

  return out.join("");
}
