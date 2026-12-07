import { mkdir, writeFile, access } from "node:fs/promises";
import path from "node:path";
import { createHash } from "node:crypto";

const ORIGIN = "https://www.neworleansstylefishingcharters.com";
const UA =
  "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36";
const ROOT = path.resolve("scraped/legacy");
const IMAGE_DIR = path.join(ROOT, "images");

const SKIP_PAGE_PATHS = new Set(["/"]);

async function getText(url) {
  const res = await fetch(url, { headers: { "User-Agent": UA, Accept: "text/html,application/xml" } });
  if (!res.ok) throw new Error(`${res.status} ${url}`);
  return res.text();
}

function decode(text) {
  return text
    .replace(/<script[\s\S]*?<\/script>/gi, " ")
    .replace(/<style[\s\S]*?<\/style>/gi, " ")
    .replace(/<br\s*\/?>/gi, "\n")
    .replace(/<[^>]+>/g, "")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#8217;|&#8216;|&rsquo;|&lsquo;|&#39;/g, "'")
    .replace(/&#8220;|&#8221;|&ldquo;|&rdquo;/g, '"')
    .replace(/&#8211;|&ndash;/g, "–")
    .replace(/&#8212;|&mdash;/g, "—")
    .replace(/&#8230;|&hellip;/g, "…")
    .replace(/&#(\d+);/g, (_, n) => String.fromCharCode(Number(n)))
    .replace(/[ \t]+\n/g, "\n")
    .replace(/\n{3,}/g, "\n\n")
    .replace(/[ \t]{2,}/g, " ")
    .trim();
}

function locs(xml) {
  return [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1].trim());
}

function slugFromUrl(url) {
  const pathname = new URL(url).pathname.replace(/^\/|\/$/g, "");
  return pathname || "home";
}

function mainHtml(html) {
  const start = html.indexOf('id="main-content"');
  if (start < 0) return "";
  const footer = html.indexOf("tb_footer", start);
  return html.slice(start, footer > start ? footer : html.length);
}

function titleOf(html, content) {
  const h1 = content.match(/<h1[^>]*>([\s\S]*?)<\/h1>/i);
  if (h1) return decode(h1[1]);
  const titled = html.match(/<title>([^<]+)<\/title>/i);
  return titled ? decode(titled[1]).replace(/\s*[|–-]\s*New Orleans Style Fishing Charters.*$/i, "").trim() : "";
}

function blocksFrom(content) {
  const blocks = [];
  const re = /<(h[1-6]|p|li|figcaption|blockquote)\b[^>]*>([\s\S]*?)<\/\1>/gi;
  let match;
  while ((match = re.exec(content))) {
    pushBlock(blocks, match[1].toLowerCase(), decode(match[2]));
  }
  const leaf = /<div\b[^>]*>\s*((?:<(?:strong|em|a|span|br)\b[^>]*>|<\/(?:strong|em|a|span)>|<br\s*\/?>|[^<])+)<\/div>/gi;
  while ((match = leaf.exec(content))) {
    pushBlock(blocks, "text", decode(match[1]));
  }
  const label = /<label\b[^>]*>([\s\S]*?)<\/label>/gi;
  while ((match = label.exec(content))) {
    pushBlock(blocks, "label", decode(match[1]).replace(/\*+/g, "").trim());
  }
  return blocks;
}

function pushBlock(blocks, type, text) {
  if (!text || text.length < 2) return;
  const prev = blocks[blocks.length - 1];
  if (prev && prev.type === type && prev.text === text) return;
  if (blocks.some((block) => block.text === text)) return;
  blocks.push({ type, text });
}

function absolute(url) {
  if (!url || url.startsWith("data:")) return "";
  try {
    return new URL(url, ORIGIN).href.split("#")[0];
  } catch {
    return "";
  }
}

function largestSrc(tag) {
  const srcset = tag.match(/srcset="([^"]+)"/i)?.[1];
  let best = { url: "", width: 0 };
  if (srcset) {
    for (const part of srcset.split(",")) {
      const bits = part.trim().split(/\s+/);
      const url = absolute(bits[0]);
      const width = Number((bits[1] || "").replace("w", "")) || 0;
      if (url && width >= best.width) best = { url, width };
    }
  }
  if (!best.url) best.url = absolute(tag.match(/\ssrc="([^"]+)"/i)?.[1] || "");
  return best.url;
}

function imagesFrom(content) {
  const found = [];
  const seen = new Set();
  const add = (source, alt) => {
    if (!source || seen.has(source) || !/\/wp-content\/uploads\//.test(source)) return;
    if (/\.(svg)(\?|$)/i.test(source)) return;
    seen.add(source);
    found.push({ source, alt: alt || "" });
  };
  for (const tag of content.match(/<img\b[^>]*>/gi) || []) {
    const alt = decode(tag.match(/\salt="([^"]*)"/i)?.[1] || "");
    const src = largestSrc(tag);
    if (src && !/placeholder\.png/i.test(src)) add(src, alt);
  }
  for (const chunk of content.split('class="sbi_photo').slice(1)) {
    const alt = decode(chunk.match(/<img\b[^>]*\salt="([^"]*)"/i)?.[1] || "");
    const raw = chunk.match(/data-img-src-set="([^"]+)"/i)?.[1];
    if (!raw) continue;
    const json = raw.replace(/&quot;/g, '"').replace(/&amp;/g, "&").replace(/&#038;/g, "&");
    try {
      const sizes = JSON.parse(json);
      const local = Object.values(sizes).find((url) => /neworleansstylefishingcharters\.com\/wp-content\/uploads\/.*full\.webp/.test(url))
        || Object.values(sizes).find((url) => /neworleansstylefishingcharters\.com\/wp-content\/uploads\//.test(url));
      add(typeof local === "string" ? local.replace(/&amp;/g, "&") : "", alt);
    } catch {
      // Instagram feed markup only; skip a broken item rather than inventing a photo
    }
  }
  for (const raw of content.match(/background-image:\s*url\(([^)]+)\)/gi) || []) {
    add(absolute(raw.replace(/.*url\((['"]?)/, "").replace(/['"]?\).*/, "")), "");
  }
  return found;
}

function fileFor(source) {
  const base = path.basename(new URL(source).pathname);
  const hash = createHash("sha1").update(source).digest("hex").slice(0, 8);
  return `${hash}-${base}`;
}

async function pool(items, size, worker) {
  const out = new Array(items.length);
  let index = 0;
  async function run() {
    while (index < items.length) {
      const current = index++;
      out[current] = await worker(items[current], current);
    }
  }
  await Promise.all(Array.from({ length: size }, run));
  return out;
}

const pageXml = await getText(`${ORIGIN}/page-sitemap.xml`);
const postXml = await getText(`${ORIGIN}/post-sitemap.xml`);
const pageUrls = locs(pageXml).filter((url) => !SKIP_PAGE_PATHS.has(new URL(url).pathname));
const postUrls = locs(postXml);

await mkdir(path.join(ROOT, "pages"), { recursive: true });
await mkdir(path.join(ROOT, "posts"), { recursive: true });
await mkdir(IMAGE_DIR, { recursive: true });

async function scrape(url, kind) {
  const html = await getText(url);
  const content = mainHtml(html);
  const record = {
    url,
    slug: slugFromUrl(url),
    title: titleOf(html, content),
    blocks: blocksFrom(content),
    images: imagesFrom(content),
  };
  if (!content) record.warning = "main-content region was not found";
  if (!record.blocks.length) record.warning = record.warning || "no text blocks extracted";
  const folder = kind === "post" ? "posts" : "pages";
  await writeFile(path.join(ROOT, folder, `${record.slug.replaceAll("/", "__")}.json`), JSON.stringify(record, null, 2));
  console.log(kind, record.slug, "blocks", record.blocks.length, "images", record.images.length);
  return record;
}

const pages = await pool(pageUrls, 3, (url) => scrape(url, "page").catch((error) => ({ url, error: error.message })));
const posts = await pool(postUrls, 4, (url) => scrape(url, "post").catch((error) => ({ url, error: error.message })));

const imageMap = new Map();
for (const record of [...pages, ...posts]) {
  for (const image of record.images || []) imageMap.set(image.source, image);
}

let downloaded = 0;
let failed = 0;
await pool([...imageMap.values()], 6, async (image) => {
    const name = fileFor(image.source);
    image.file = `scraped/legacy/images/${name}`;
    const dest = path.join(IMAGE_DIR, name);
    try {
      await access(dest);
      downloaded += 1;
      return;
    } catch {
      // not downloaded yet
    }
    const candidates = [image.source];
    if (image.source.includes("nofishchartdev.wpenginepowered.com")) {
      candidates.push(image.source.replace("https://nofishchartdev.wpenginepowered.com", ORIGIN));
    }
    let saved = false;
    for (const candidate of candidates) {
      try {
        const res = await fetch(candidate, { headers: { "User-Agent": UA } });
        if (!res.ok) continue;
        const bytes = Buffer.from(await res.arrayBuffer());
        if (bytes.length < 200) continue;
        await writeFile(dest, bytes);
        image.source = candidate;
        image.bytes = bytes.length;
        downloaded += 1;
        saved = true;
        break;
      } catch {
        // try the next host
      }
    }
    if (!saved) {
      image.error = "download failed";
      failed += 1;
      console.error("image fail", image.source);
    }
});

for (const record of [...pages, ...posts]) {
  if (!record.slug) continue;
  const folder = record.url && postUrls.includes(record.url) ? "posts" : "pages";
  await writeFile(
    path.join(ROOT, folder, `${record.slug.replaceAll("/", "__")}.json`),
    JSON.stringify(record, null, 2)
  );
}

const manifest = {
  source: ORIGIN,
  scrapedAt: new Date().toISOString(),
  excluded: [`${ORIGIN}/`],
  pageCount: pages.filter((item) => !item.error).length,
  postCount: posts.filter((item) => !item.error).length,
  imageCount: downloaded,
  imageFailures: failed,
  emptyText: [...pages, ...posts].filter((item) => item.warning).map((item) => ({ url: item.url, warning: item.warning })),
  errors: [...pages, ...posts].filter((item) => item.error).map((item) => ({ url: item.url, error: item.error })),
  pages: pages.filter((item) => item.slug).map((item) => ({ slug: item.slug, url: item.url, title: item.title, blocks: item.blocks.length, images: item.images.length })),
  posts: posts.filter((item) => item.slug).map((item) => ({ slug: item.slug, url: item.url, title: item.title, blocks: item.blocks.length, images: item.images.length })),
};

await writeFile(path.join(ROOT, "manifest.json"), JSON.stringify(manifest, null, 2));
console.log(JSON.stringify({ pages: manifest.pageCount, posts: manifest.postCount, images: downloaded, failed, empty: manifest.emptyText.length }, null, 2));
