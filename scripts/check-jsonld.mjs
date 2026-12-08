/**
 * Fetch key pages from a local next start and fail on bad JSON-LD.
 * Usage: node scripts/check-jsonld.mjs [baseUrl]
 */
const base = (process.argv[2] || "http://localhost:3000").replace(/\/$/, "");
const paths = [
  "/",
  "/about",
  "/pricing",
  "/blog/gamlish-faq-free-paid-after-level-10",
  "/blog/how-english-sentences-work-before-ielts",
  "/tools/listening-spelling",
];

function blocks(html) {
  const out = [];
  const re = /<script[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/gi;
  let match;
  while ((match = re.exec(html))) out.push(match[1]);
  return out;
}

function walk(value, visit) {
  if (!value || typeof value !== "object") return;
  visit(value);
  if (Array.isArray(value)) {
    for (const item of value) walk(item, visit);
    return;
  }
  for (const item of Object.values(value)) walk(item, visit);
}

const failures = [];
const ids = new Map();

for (const path of paths) {
  const res = await fetch(`${base}${path}`);
  if (!res.ok) {
    failures.push(`${path} HTTP ${res.status}`);
    continue;
  }
  const html = await res.text();
  const rawBlocks = blocks(html);
  if (rawBlocks.length === 0) failures.push(`${path} has no JSON-LD`);
  for (const raw of rawBlocks) {
    let data;
    try {
      data = JSON.parse(raw);
    } catch (error) {
      failures.push(`${path} invalid JSON: ${error.message}`);
      continue;
    }
    walk(data, (node) => {
      const id = node["@id"];
      const type = node["@type"];
      if (typeof id === "string" && type) {
        const typeKey = JSON.stringify(type);
        const prev = ids.get(`${path} ${id}`);
        if (prev && prev !== typeKey) {
          failures.push(`${path} duplicate @id ${id} with different @type`);
        }
        ids.set(`${path} ${id}`, typeKey);
      }
      const blob = JSON.stringify(node);
      if (node["@type"] === "Review" || node["@type"] === "AggregateRating" || node.aggregateRating) {
        failures.push(`${path} has Review or aggregateRating`);
      }
      if (/\bcamp\b/i.test(blob)) failures.push(`${path} schema contains camp`);
      const withoutWww = blob.replaceAll("https://www.gamlish.com", "");
      if (/https:\/\/gamlish\.com\b/.test(withoutWww)) {
        failures.push(`${path} schema uses apex https://gamlish.com`);
      }
      const typeText = JSON.stringify(node["@type"] ?? "");
      if (typeText.includes("Organization") && Array.isArray(node.sameAs)) {
        for (const link of node.sameAs) {
          const text = String(link);
          if (/ieltshabib|x\.com|youtube/i.test(text)) {
            failures.push(`${path} Organization.sameAs contains ${text}`);
          }
        }
      }
      const texts = [];
      if (node["@type"] === "Question") {
        const answer = node.acceptedAnswer;
        const answerText = answer && typeof answer === "object" ? answer.text : "";
        texts.push(`${node.name ?? ""} ${answerText ?? ""}`);
      } else {
        for (const [key, value] of Object.entries(node)) {
          if (key === "articleBody" || key === "@id" || key === "url") continue;
          if (typeof value === "string") texts.push(value);
        }
      }
      for (const value of texts) {
        if (value.startsWith("http")) continue;
        if (/levels?\s*11|advanced/i.test(value) && !/pre-order|PreOrder|প্রি-অর্ডার/i.test(value)) {
          failures.push(`${path} Advanced text missing pre-order: ${value.slice(0, 160)}`);
        }
        if (/\bguarantee\b/i.test(value) && !/\b(not|no)\b/i.test(value)) {
          failures.push(`${path} guarantee without not/no: ${value.slice(0, 160)}`);
        }
      }
    });
  }
}

if (failures.length) {
  console.error(failures.join("\n"));
  process.exit(1);
}
console.log(`PASS json-ld on ${paths.length} pages`);
