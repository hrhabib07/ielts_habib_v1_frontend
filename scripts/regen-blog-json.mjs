import fs from "fs";
import path from "path";

function escapeHtml(text) {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function inline(text) {
  let s = escapeHtml(text);
  s = s.replace(
    /\[([^\]]+)\]\(([^)]+)\)/g,
    (_m, label, href) => `<a href="${href.replace(/"/g, "")}">${label}</a>`,
  );
  s = s.replace(/`([^`]+)`/g, "<code>$1</code>");
  s = s.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
  s = s.replace(/\*([^*]+)\*/g, "<em>$1</em>");
  return s;
}

function mdToHtml(md) {
  const lines = md.replace(/\r\n/g, "\n").split("\n");
  const out = [];
  let i = 0;
  while (i < lines.length) {
    const line = lines[i];
    if (!line.trim()) {
      i += 1;
      continue;
    }
    if (line.trim().startsWith("|")) {
      const rows = [];
      while (i < lines.length && lines[i].trim().startsWith("|")) {
        rows.push(lines[i]);
        i += 1;
      }
      if (rows.length >= 2) {
        const parse = (r) =>
          r
            .trim()
            .replace(/^\|/, "")
            .replace(/\|$/, "")
            .split("|")
            .map((c) => c.trim());
        const header = parse(rows[0]);
        const body = rows.slice(2).map(parse);
        out.push(
          `<div class="overflow-x-auto"><table><thead><tr>${header
            .map((c) => `<th>${inline(c)}</th>`)
            .join("")}</tr></thead><tbody>${body
            .map(
              (cells) =>
                `<tr>${cells.map((c) => `<td>${inline(c)}</td>`).join("")}</tr>`,
            )
            .join("")}</tbody></table></div>`,
        );
      }
      continue;
    }
    if (/^[-*] /.test(line)) {
      const items = [];
      while (i < lines.length) {
        const m = lines[i].match(/^[-*] (.+)$/);
        if (!m) break;
        items.push(`<li>${inline(m[1])}</li>`);
        i += 1;
      }
      out.push(`<ul>${items.join("")}</ul>`);
      continue;
    }
    if (/^\d+\. /.test(line)) {
      const items = [];
      while (i < lines.length) {
        const m = lines[i].match(/^\d+\. (.+)$/);
        if (!m) break;
        items.push(`<li>${inline(m[1])}</li>`);
        i += 1;
      }
      out.push(`<ol>${items.join("")}</ol>`);
      continue;
    }
    if (line.startsWith("#")) {
      i += 1;
      continue;
    }
    const paras = [];
    while (
      i < lines.length &&
      lines[i].trim() &&
      !lines[i].startsWith("#") &&
      !lines[i].trim().startsWith("|") &&
      !/^[-*] /.test(lines[i]) &&
      !/^\d+\. /.test(lines[i])
    ) {
      paras.push(lines[i]);
      i += 1;
    }
    if (paras.length === 0) {
      i += 1;
      continue;
    }
    out.push(`<p>${inline(paras.join(" "))}</p>`);
  }
  return out.join("");
}

function parseFront(rawInput) {
  const raw = rawInput.replace(/^\uFEFF/, "").replace(/\r\n/g, "\n");
  if (!raw.startsWith("---")) throw new Error("missing frontmatter");
  const end = raw.indexOf("\n---", 3);
  const fm = raw.slice(3, end).trim();
  const body = raw.slice(end + 4).trim();
  const meta = {};
  let arr = null;
  for (const line of fm.split("\n")) {
    if (/^keywords:/.test(line)) {
      arr = [];
      meta.keywords = arr;
      continue;
    }
    if (/^takeaways:/.test(line)) {
      arr = [];
      meta.takeaways = arr;
      continue;
    }
    if (/^\s+- /.test(line) && arr) {
      arr.push(line.replace(/^\s+- /, "").trim());
      continue;
    }
    arr = null;
    const m = line.match(/^(\w+):\s*(.*)$/);
    if (!m) continue;
    let v = m[2].trim();
    if (
      (v.startsWith('"') && v.endsWith('"')) ||
      (v.startsWith("'") && v.endsWith("'"))
    ) {
      v = v.slice(1, -1);
    }
    if (m[1] === "readingMinutes") meta[m[1]] = Number(v);
    else meta[m[1]] = v;
  }
  return { meta, body };
}

const dir = "content/blog";
const files = fs
  .readdirSync(dir)
  .filter((f) => f.endsWith(".md") && f !== "SCHEDULE.md");
const posts = [];
for (const file of files) {
  const raw = fs.readFileSync(path.join(dir, file), "utf8");
  const { meta, body } = parseFront(raw);
  const parts = body.split(/\n## /);
  const introMd = parts[0].replace(/^# .+\n+/, "").trim();
  const sections = [];
  for (let i = 1; i < parts.length; i += 1) {
    const block = parts[i];
    const nl = block.indexOf("\n");
    const heading = (nl === -1 ? block : block.slice(0, nl)).trim();
    const secBody = nl === -1 ? "" : block.slice(nl + 1).trim();
    sections.push({ heading, bodyHtml: mdToHtml(secBody) });
  }
  posts.push({
    slug: meta.slug,
    title: meta.title,
    description: meta.description,
    keywords: meta.keywords || [],
    h1: meta.h1 || meta.title,
    publishedAt: meta.publishedAt,
    updatedAt: meta.updatedAt || meta.publishedAt,
    readingMinutes: meta.readingMinutes || 5,
    introHtml: mdToHtml(introMd),
    sections,
    takeaways: meta.takeaways || [],
    cta: { label: "Play the free levels on Gamlish", href: "/play" },
  });
}
const missing = posts.filter((p) => !p.slug || !p.publishedAt);
if (missing.length) {
  console.error(
    "missing fields",
    missing.map((p) => ({ slug: p.slug, publishedAt: p.publishedAt, title: p.title })),
  );
  process.exit(1);
}
posts.sort((a, b) => String(a.publishedAt).localeCompare(String(b.publishedAt)));
const json = JSON.stringify(posts, null, 2).replace(
  /Gamlish · The Game of English/g,
  "GAMLISH - The Game of English",
);
fs.writeFileSync("lib/blog/generated-posts.json", `${json}\n`);
const faq = posts.find((p) => p.slug === "gamlish-faq-free-paid-after-level-10");
console.log(`wrote ${posts.length} posts; faq publishedAt=${faq?.publishedAt}; sections=${faq?.sections?.length}`);
