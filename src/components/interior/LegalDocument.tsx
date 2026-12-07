import type { ReactNode } from "react";
import Reveal from "@/components/interior/Reveal";

type Block = { type: string; text: string };

export type LegalLink = { phrase: string; href: string };

function RichText({ text, links }: { text: string; links: LegalLink[] }) {
  type Piece = { text: string; href?: string };
  let pieces: Piece[] = [{ text }];

  for (const link of links) {
    pieces = pieces.flatMap((piece) => {
      if (piece.href || !piece.text.includes(link.phrase)) return [piece];
      const bits = piece.text.split(link.phrase);
      const next: Piece[] = [];
      bits.forEach((bit, index) => {
        if (bit) next.push({ text: bit });
        if (index < bits.length - 1) next.push({ text: link.phrase, href: link.href });
      });
      return next;
    });
  }

  pieces = pieces.flatMap((piece) => {
    if (piece.href) return [piece];
    const pattern = /(https?:\/\/[^\s]+|[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,})/gi;
    const next: Piece[] = [];
    let last = 0;
    for (const match of piece.text.matchAll(pattern)) {
      const index = match.index ?? 0;
      if (index > last) next.push({ text: piece.text.slice(last, index) });
      const raw = match[0];
      const trimmed = raw.replace(/[).,]+$/, "");
      const href = trimmed.includes("@") && !trimmed.startsWith("http") ? `mailto:${trimmed}` : trimmed;
      next.push({ text: trimmed, href });
      if (trimmed.length < raw.length) next.push({ text: raw.slice(trimmed.length) });
      last = index + raw.length;
    }
    if (last < piece.text.length) next.push({ text: piece.text.slice(last) });
    return next.length ? next : [piece];
  });

  return pieces.map((piece, index) => {
    if (!piece.href) return <span key={index}>{piece.text}</span>;
    const external = piece.href.startsWith("http");
    return (
      <a
        key={index}
        href={piece.href}
        {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        className="text-[#203F39] underline decoration-[#BF754C]/70 underline-offset-2 hover:text-[#BF754C]"
      >
        {piece.text}
      </a>
    );
  });
}

function blocksToNodes(blocks: Block[], links: LegalLink[]) {
  const nodes: ReactNode[] = [];
  let index = 0;

  while (index < blocks.length) {
    const block = blocks[index];

    if (block.type === "li") {
      const items: string[] = [];
      while (blocks[index]?.type === "li") {
        items.push(blocks[index].text);
        index += 1;
      }
      nodes.push(
        <ul key={`list-${index}`} className="mt-3 list-disc space-y-2 pl-5 text-[15px] sm:text-base text-[#455350] leading-relaxed">
          {items.map((item) => (
            <li key={item}>
              <RichText text={item} links={links} />
            </li>
          ))}
        </ul>,
      );
      continue;
    }

    if (block.type === "h2") {
      nodes.push(
        <h2 key={`h2-${index}`} className="mt-10 font-display text-2xl sm:text-[28px] font-bold text-[#203F39] tracking-tight leading-snug border-b border-[#BF754C]/35 pb-2 first:mt-0">
          <RichText text={block.text} links={links} />
        </h2>,
      );
    } else if (block.type === "h3") {
      nodes.push(
        <h3 key={`h3-${index}`} className="mt-7 font-display text-xl font-bold text-[#203F39] leading-snug">
          <RichText text={block.text} links={links} />
        </h3>,
      );
    } else if (block.type === "h4") {
      nodes.push(
        <h4 key={`h4-${index}`} className="mt-5 font-display text-lg font-bold text-[#203F39] leading-snug">
          <RichText text={block.text} links={links} />
        </h4>,
      );
    } else {
      nodes.push(
        <p key={`p-${index}`} className="mt-3 text-[15px] sm:text-base text-[#455350] leading-relaxed">
          <RichText text={block.text} links={links} />
        </p>,
      );
    }

    index += 1;
  }

  return nodes;
}

export default function LegalDocument({ blocks, links = [] }: { blocks: Block[]; links?: LegalLink[] }) {
  const body = blocks.filter((block, index) => !(index === 0 && block.type === "h1"));
  return (
    <Reveal>
      <article className="max-w-3xl mx-auto rounded-2xl bg-[#FDFBF7] border border-[#849481]/50 shadow-[0_22px_46px_-22px_rgba(21,43,39,0.28)] px-5 py-8 sm:px-10 sm:py-12 break-words [overflow-wrap:anywhere]">
        {blocksToNodes(body, links)}
      </article>
    </Reveal>
  );
}
