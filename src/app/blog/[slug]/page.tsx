import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import InteriorPage from "@/components/InteriorPage";
import posts from "@/data/blogArchive.json";

type Block = { type: string; text: string };

type Post = {
  slug: string;
  title: string;
  date: string;
  excerpt: string;
  image: string;
  blocks: Block[];
};

const archive = posts as Post[];

export function generateStaticParams() {
  return archive.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = archive.find((item) => item.slug === slug);
  if (!post) return { title: "Blog | New Orleans Style Fishing Charters" };
  return {
    title: `${post.title} | New Orleans Style Fishing Charters`,
    description: post.excerpt || post.title,
  };
}

function ArticleBody({ blocks }: { blocks: Block[] }) {
  const nodes = [];
  let index = 0;
  while (index < blocks.length) {
    const block = blocks[index];
    if (block.type === "li") {
      const items = [];
      const key = `list-${index}`;
      while (index < blocks.length && blocks[index].type === "li") {
        items.push(blocks[index].text);
        index += 1;
      }
      nodes.push(
        <ul key={key} className="mt-3 list-disc pl-5 space-y-1 text-[#455350]">
          {items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      );
      continue;
    }
    if (block.type === "h2") {
      nodes.push(
        <h2 key={index} className="mt-8 font-display text-2xl font-bold text-[#203F39]">
          {block.text}
        </h2>
      );
    } else if (block.type === "h3") {
      nodes.push(
        <h3 key={index} className="mt-6 font-display text-xl font-bold text-[#203F39]">
          {block.text}
        </h3>
      );
    } else {
      nodes.push(
        <p key={index} className="mt-4 text-[#455350] leading-relaxed">
          {block.text}
        </p>
      );
    }
    index += 1;
  }
  return <div>{nodes}</div>;
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = archive.find((item) => item.slug === slug);
  if (!post) notFound();

  return (
    <InteriorPage eyebrow={post.date || "From the bayou"} title={post.title}>
      {post.image ? (
        <img src={post.image} alt="" className="w-full max-h-[460px] object-cover rounded-2xl" />
      ) : null}
      <ArticleBody blocks={post.blocks} />
      <Link href="/blog" className="mt-10 inline-block font-bold text-[#BF754C] hover:text-[#203F39]">
        ← All fishing reports
      </Link>
    </InteriorPage>
  );
}
