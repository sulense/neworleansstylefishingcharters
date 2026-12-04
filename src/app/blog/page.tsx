import type { Metadata } from "next";
import Link from "next/link";
import InteriorPage from "@/components/InteriorPage";
import posts from "@/data/blogArchive.json";

export const metadata: Metadata = {
  title: "Blog | New Orleans Style Fishing Charters",
  description:
    "Fishing reports and charter tips from Captain Jason Shilling in Lafitte, Louisiana.",
};

export default function BlogPage() {
  return (
    <InteriorPage
      eyebrow="From the bayou"
      title="Fishing Blog"
      lede="Seasonal reports, recipes, and first-trip advice from Captain Jason."
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {posts.map((post) => (
          <article key={post.slug} className="rounded-2xl overflow-hidden bg-white border border-[#849481]/35 flex flex-col">
            {post.image ? (
              <img src={post.image} alt="" className="w-full aspect-[16/10] object-cover" />
            ) : null}
            <div className="p-5 flex-1 flex flex-col">
              <p className="text-xs uppercase tracking-[0.14em] font-bold text-[#BF754C]">{post.date}</p>
              <h2 className="mt-2 font-display text-xl font-bold text-[#203F39] leading-snug">
                <Link href={`/blog/${post.slug}`} className="hover:text-[#BF754C]">
                  {post.title}
                </Link>
              </h2>
              {post.excerpt ? (
                <p className="mt-2 text-sm text-[#455350] leading-relaxed flex-1">{post.excerpt}</p>
              ) : null}
            </div>
          </article>
        ))}
      </div>
    </InteriorPage>
  );
}
