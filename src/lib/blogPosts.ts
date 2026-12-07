import fs from "fs";
import path from "path";
import blogIndex from "../../scraped/legacy/pages/fishing-blog.json";

export type BlogBlock = { type: string; text: string };
export type BlogImage = { source?: string; alt?: string; file?: string };

export type BlogPost = {
  slug: string;
  title: string;
  byline: string;
  date: string;
  time: number;
  excerpt: string;
  image?: BlogImage;
  blocks: BlogBlock[];
  images: BlogImage[];
};

type RawPost = {
  slug: string;
  title: string;
  blocks: BlogBlock[];
  images?: BlogImage[];
};

const POSTS_DIR = path.join(process.cwd(), "scraped", "legacy", "posts");

const BIO = /^i[’']m captain jason shilling, owner and fishing guide/i;

function decode(text: string) {
  return text
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#8217;|&rsquo;/g, "’")
    .replace(/&#8216;|&lsquo;/g, "‘")
    .replace(/&#8220;|&ldquo;/g, "“")
    .replace(/&#8221;|&rdquo;/g, "”")
    .replace(/&#8211;|&ndash;/g, "–")
    .replace(/&#8212;|&mdash;/g, "—")
    .replace(/&hellip;/g, "…")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">");
}

function normalize(text: string) {
  return text.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
}

function parseTime(date: string) {
  const time = Date.parse(date.replace(/(\d),(\d)/, "$1, $2"));
  return Number.isNaN(time) ? 0 : time;
}

function indexImages() {
  const map = new Map<string, BlogImage>();
  for (const image of blogIndex.images) {
    if (!image.file || !image.alt) continue;
    map.set(normalize(image.alt), image);
  }
  return map;
}

function loadPost(raw: RawPost, covers: Map<string, BlogImage>): BlogPost {
  const blocks = raw.blocks.map((block) => ({ ...block, text: decode(block.text) }));
  const bylineBlock = blocks.find((block) => /^by\s+.+\|/i.test(block.text));
  const bylineMatch = bylineBlock?.text.match(/^by\s+(.+?)\s*\|\s*(.+)$/i);
  const byline = bylineMatch ? bylineMatch[1] : "";
  const date = bylineMatch ? bylineMatch[2].trim() : "";

  const body = blocks.filter((block) => {
    if (block === blocks[0] && /^h1$/i.test(block.type)) return false;
    if (block === bylineBlock) return false;
    if (BIO.test(block.text)) return false;
    if (/&larr;|&rarr;|←|→/.test(block.text) && block.type === "text") return false;
    return true;
  });

  const excerpt = body.find((block) => block.type === "p" && block.text.length > 40)?.text || "";
  const ownImage = (raw.images || []).find((image) => image.file && !/jason-circle/i.test(image.file));
  const cover = covers.get(normalize(raw.title)) || ownImage;

  return {
    slug: raw.slug,
    title: decode(raw.title),
    byline,
    date,
    time: parseTime(date),
    excerpt,
    image: cover?.file ? cover : undefined,
    blocks: body,
    images: (raw.images || []).filter((image) => image.file && !/jason-circle/i.test(image.file || "")),
  };
}

export function getBlogPosts() {
  const covers = indexImages();
  return fs
    .readdirSync(POSTS_DIR)
    .filter((name) => name.endsWith(".json"))
    .map((name) => JSON.parse(fs.readFileSync(path.join(POSTS_DIR, name), "utf8")) as RawPost)
    .map((raw) => loadPost(raw, covers))
    .sort((a, b) => b.time - a.time || a.title.localeCompare(b.title));
}

export function getBlogPost(slug: string) {
  return getBlogPosts().find((post) => post.slug === slug);
}
