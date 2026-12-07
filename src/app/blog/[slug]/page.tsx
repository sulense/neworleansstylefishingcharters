import type { Metadata } from "next";
import { notFound } from "next/navigation";
import InteriorPage from "@/components/InteriorPage";
import Reveal from "@/components/interior/Reveal";
import { legacyImageSrc } from "@/lib/legacyImage";
import { getBlogPost, getBlogPosts } from "@/lib/blogPosts";

export function generateStaticParams() {
  return getBlogPosts().map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPost(slug);
  return {
    title: post ? `${post.title} | New Orleans Style Fishing Charters` : "Fishing Blog",
    description: post?.excerpt || post?.title,
  };
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getBlogPost(slug);
  if (!post) notFound();

  const lead = post.images[0];

  return (
    <InteriorPage title={post.title} lede={post.date ? `${post.byline ? `${post.byline} · ` : ""}${post.date}` : undefined}>
      <Reveal>
      <article className="max-w-3xl mx-auto">
        {lead?.file ? (
          <div className="group overflow-hidden rounded-2xl border border-[#849481]/45 shadow-[0_22px_46px_-22px_rgba(21,43,39,0.28)] hover:border-[#BF754C] hover:shadow-[0_30px_58px_-18px_rgba(21,43,39,0.36)] transition-all duration-300">
            <img
              src={legacyImageSrc(lead.file)}
              alt={lead.alt || ""}
              className="w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
            />
          </div>
        ) : null}
        <div className={`${lead?.file ? "mt-8 lg:mt-10" : ""} space-y-5`}>
          {post.blocks.map((block, index) => {
            if (/^h[2-6]$/.test(block.type)) {
              return (
                <h2 key={`${block.text}-${index}`} className="pt-3 font-display text-2xl sm:text-[28px] font-bold text-[#203F39] leading-snug">
                  {block.text}
                </h2>
              );
            }
            return (
              <p key={`${block.text.slice(0, 24)}-${index}`} className="text-[15px] sm:text-base text-[#455350] leading-[1.75] whitespace-pre-line">
                {block.text}
              </p>
            );
          })}
        </div>
        {post.images.length > 1 ? (
          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {post.images.slice(1).map((image) => (
              <div key={image.file} className="group overflow-hidden rounded-2xl border border-[#849481]/45 hover:border-[#BF754C] transition-all duration-300">
                <img
                  src={legacyImageSrc(image.file || "")}
                  alt={image.alt || ""}
                  className="w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
              </div>
            ))}
          </div>
        ) : null}
      </article>
      </Reveal>
    </InteriorPage>
  );
}
