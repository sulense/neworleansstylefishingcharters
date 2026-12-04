import { writeFile } from "node:fs/promises";

const UA =
  "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36";

async function getHtml(url) {
  const res = await fetch(url, { headers: { "User-Agent": UA, Accept: "text/html" } });
  if (!res.ok) throw new Error(`${res.status} ${url}`);
  return res.text();
}

function decode(text) {
  return text
    .replace(/<[^>]+>/g, "")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#8217;|&#39;|&rsquo;/g, "'")
    .replace(/&#8216;/g, "'")
    .replace(/&#8220;|&ldquo;/g, '"')
    .replace(/&#8221;|&rdquo;/g, '"')
    .replace(/&#8211;|&ndash;/g, "–")
    .replace(/&#8212;|&mdash;/g, "—")
    .replace(/&#8230;|&hellip;/g, "…")
    .replace(/&#(\d+);/g, (_, n) => String.fromCharCode(Number(n)))
    .replace(/\s+/g, " ")
    .trim();
}

function listingPosts(html) {
  const posts = [];
  const chunks = html.split('<article id="post-').slice(1);
  for (const chunk of chunks) {
    const block = chunk.split("</article>")[0];
    const href = block.match(/<h3 class="entry-title">\s*<a href="([^"]+)"/)?.[1];
    const title = decode(block.match(/<h3 class="entry-title">\s*<a href="[^"]+">([\s\S]*?)<\/a>/)?.[1] || "");
    const date = decode(block.match(/<span class="published">([^<]+)<\/span>/)?.[1] || "");
    const excerpt = decode(block.match(/<div class="post-content-inner">([\s\S]*?)<\/div>/)?.[1] || "");
    const image = block.match(/<img[^>]+src="([^"]+)"/)?.[1] || "";
    if (!href || !title) continue;
    const slug = new URL(href).pathname.replace(/^\/|\/$/g, "");
    posts.push({ slug, title, date, excerpt, image, href });
  }
  const next = html.match(/Older Entries<\/a>/)
    ? html.match(/<a href="([^"]+)"[^>]*>\s*&laquo;\s*Older Entries/)?.[1]
    : null;
  return { posts, next };
}

function articleBlocks(html) {
  const markers = [
    '<div class="et_pb_module et_pb_post_content',
    '<div class="entry-content">',
    'class="post-content"',
  ];
  let start = -1;
  for (const marker of markers) {
    start = html.indexOf(marker);
    if (start >= 0) break;
  }
  if (start < 0) return [];
  const endCandidates = [
    html.indexOf("et_pb_posts_nav", start),
    html.indexOf("et_pb_post_nav_0_tb_body", start),
    html.indexOf('id="sidebar"', start),
    html.indexOf('id="comment-wrap"', start),
  ].filter((n) => n > start);
  const end = endCandidates.length ? Math.min(...endCandidates) : start + 20000;
  const slice = html.slice(start, end);
  const blocks = [];
  const re = /<(p|h2|h3|li)\b[^>]*>([\s\S]*?)<\/\1>/gi;
  let match;
  while ((match = re.exec(slice))) {
    const text = decode(match[2]);
    if (!text || text.length < 2) continue;
    const type = match[1].toLowerCase();
    blocks.push({ type: type === "li" ? "li" : type, text });
  }
  return blocks;
}

const all = [];
let url = "https://www.neworleansstylefishingcharters.com/fishing-blog/";
const seen = new Set();
while (url && !seen.has(url)) {
  seen.add(url);
  console.log("list", url);
  const html = await getHtml(url);
  const { posts, next } = listingPosts(html);
  console.log("  posts", posts.length);
  all.push(...posts);
  url = next || "";
}

const unique = [];
const slugs = new Set();
for (const post of all) {
  if (slugs.has(post.slug)) continue;
  slugs.add(post.slug);
  unique.push(post);
}

async function pool(items, size, worker) {
  const out = new Array(items.length);
  let i = 0;
  async function run() {
    while (i < items.length) {
      const idx = i++;
      out[idx] = await worker(items[idx], idx);
    }
  }
  await Promise.all(Array.from({ length: size }, run));
  return out;
}

const filled = await pool(unique, 4, async (post, idx) => {
  console.log("post", idx + 1, post.slug);
  try {
    const html = await getHtml(post.href);
    const blocks = articleBlocks(html);
    const hero = html.match(/et_pb_title_featured_container[\s\S]*?<img[^>]+src="([^"]+)"/)?.[1] || post.image;
    return { ...post, image: hero, blocks };
  } catch (err) {
    console.error("fail", post.slug, err.message);
    return { ...post, blocks: [] };
  }
});

await writeFile(
  new URL("../src/data/blogArchive.json", import.meta.url),
  JSON.stringify(filled, null, 2)
);
console.log("wrote", filled.length);
