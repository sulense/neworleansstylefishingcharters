import fs from "fs";
import path from "path";
import gallery from "../../scraped/legacy/pages/new-orleans-fishing-charter-gallery.json";

export type GalleryPhoto = { file: string; alt: string };

const SKIP = /marina-\d+|jason-circle|logo|header-logo|favicon/i;
const SCRAPED_DIR = path.join(process.cwd(), "scraped", "legacy", "images");
const PUBLIC_DIR = path.join(process.cwd(), "public", "images", "legacy");

function fileName(file: string) {
  return file.split(/[/\\]/).pop() || file;
}

function imageKey(name: string) {
  return fileName(name)
    .replace(/^[a-f0-9]{6,}-/i, "")
    .replace(/-\d+x\d+(?=\.[a-z]+$)/i, "")
    .replace(/-scaled(?:-\d+)?(?=\.)/i, "")
    .replace(/-e\d+(?=\.)/i, "");
}

function collectAlts() {
  const alts = new Map<string, string>();
  for (const folder of ["pages", "posts"]) {
    const dir = path.join(process.cwd(), "scraped", "legacy", folder);
    if (!fs.existsSync(dir)) continue;
    for (const name of fs.readdirSync(dir)) {
      if (!name.endsWith(".json")) continue;
      const data = JSON.parse(fs.readFileSync(path.join(dir, name), "utf8")) as {
        images?: { file?: string; alt?: string }[];
      };
      for (const image of data.images || []) {
        if (!image.file || !image.alt) continue;
        const base = fileName(image.file);
        if (!alts.has(base)) alts.set(base, image.alt);
      }
    }
  }
  return alts;
}

function publish(name: string) {
  const dest = path.join(PUBLIC_DIR, name);
  if (!fs.existsSync(dest)) {
    fs.mkdirSync(PUBLIC_DIR, { recursive: true });
    fs.copyFileSync(path.join(SCRAPED_DIR, name), dest);
  }
  return `scraped/legacy/images/${name}`;
}

export function getGalleryPhotos() {
  const alts = collectAlts();
  const profileName = gallery.images[0]?.file ? fileName(gallery.images[0].file) : "";
  const best = new Map<string, { name: string; size: number }>();

  for (const name of fs.existsSync(SCRAPED_DIR) ? fs.readdirSync(SCRAPED_DIR) : []) {
    if (SKIP.test(name) || name === profileName) continue;
    const size = fs.statSync(path.join(SCRAPED_DIR, name)).size;
    const key = imageKey(name);
    const current = best.get(key);
    if (current && current.size >= size) continue;
    best.set(key, { name, size });
  }

  const chosen = new Map<string, GalleryPhoto>();
  const ordered: string[] = [];

  const remember = (name: string) => {
    const key = imageKey(name);
    const winner = best.get(key);
    if (!winner || chosen.has(key)) return;
    chosen.set(key, { file: publish(winner.name), alt: alts.get(winner.name) || alts.get(name) || "" });
    ordered.push(key);
  };

  for (const image of gallery.images.slice(1)) {
    if (image.file) remember(fileName(image.file));
  }
  for (const item of best.values()) remember(item.name);

  const profileFile = profileName && fs.existsSync(path.join(SCRAPED_DIR, profileName)) ? publish(profileName) : "";

  return {
    profile: profileFile ? { file: profileFile, alt: gallery.images[0]?.alt || "" } : null,
    photos: ordered.map((key) => chosen.get(key)!),
  };
}
