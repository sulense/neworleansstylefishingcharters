"use client";

import { useState } from "react";
import { CaretDown as ChevronDown } from "@phosphor-icons/react/dist/ssr";
import { Band } from "@/components/interior/Frames";
import { legacyImageSrc } from "@/lib/legacyImage";

type Block = { type: string; text: string };
type LegacyImage = { source?: string; alt?: string; file?: string };

type RateCard = { people: string; price: string; note?: string };
type IncludeCard = { title: string; detail: string };
type FaqPair = { q: string; a: string };

type Segment =
  | { kind: "rates"; cards: RateCard[] }
  | { kind: "includes"; items: IncludeCard[] }
  | { kind: "faqs"; items: FaqPair[] }
  | { kind: "heading"; level: string; text: string }
  | { kind: "prose"; paragraphs: string[] }
  | { kind: "list"; items: string[] }
  | { kind: "specs"; lines: string[] };

function segment(blocks: Block[]): Segment[] {
  const out: Segment[] = [];
  let index = 0;

  while (index < blocks.length) {
    const block = blocks[index];
    const next = blocks[index + 1];

    if (block.type === "h4" && next?.type === "h3" && next.text.startsWith("$")) {
      const cards: RateCard[] = [];
      while (blocks[index]?.type === "h4" && blocks[index + 1]?.type === "h3" && blocks[index + 1].text.startsWith("$")) {
        const people = blocks[index].text;
        const price = blocks[index + 1].text;
        index += 2;
        let note: string | undefined;
        if (blocks[index]?.type === "p" && /all inclusive|total cost/i.test(blocks[index].text)) {
          note = blocks[index].text;
          index += 1;
        }
        cards.push({ people, price, note });
      }
      out.push({ kind: "rates", cards });
      continue;
    }

    if (block.type === "p" && block.text.startsWith("Q:") && next?.type === "p" && next.text.startsWith("A:")) {
      const items: FaqPair[] = [];
      while (blocks[index]?.type === "p" && blocks[index].text.startsWith("Q:") && blocks[index + 1]?.text.startsWith("A:")) {
        items.push({ q: blocks[index].text, a: blocks[index + 1].text });
        index += 2;
      }
      out.push({ kind: "faqs", items });
      continue;
    }

    if (block.type === "h4" && next?.type === "p") {
      const items: IncludeCard[] = [];
      while (blocks[index]?.type === "h4" && blocks[index + 1]?.type === "p") {
        items.push({ title: blocks[index].text, detail: blocks[index + 1].text });
        index += 2;
      }
      out.push({ kind: "includes", items });
      continue;
    }

    if ((block.type === "h4" || block.type === "h1") && block.text.length > 140) {
      out.push({ kind: "prose", paragraphs: [block.text] });
      index += 1;
      continue;
    }

    if (block.type === "li") {
      const items: string[] = [];
      while (blocks[index]?.type === "li") {
        items.push(blocks[index].text);
        index += 1;
      }
      out.push({ kind: "list", items });
      continue;
    }

    if (block.type === "text") {
      const lines: string[] = [];
      while (blocks[index]?.type === "text") {
        lines.push(blocks[index].text);
        index += 1;
      }
      out.push({ kind: "specs", lines });
      continue;
    }

    if (/^h[1-6]$/.test(block.type)) {
      out.push({ kind: "heading", level: block.type, text: block.text });
      index += 1;
      continue;
    }

    if (block.type === "p" || block.type === "label") {
      const paragraphs: string[] = [];
      while (
        blocks[index] &&
        (blocks[index].type === "p" || blocks[index].type === "label") &&
        !blocks[index].text.startsWith("Q:")
      ) {
        paragraphs.push(blocks[index].text);
        index += 1;
      }
      out.push({ kind: "prose", paragraphs });
      continue;
    }

    index += 1;
  }

  return out;
}

function RateCards({ cards }: { cards: RateCard[] }) {
  return (
    <Band tone="green">
    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6 lg:gap-8 max-w-5xl mx-auto items-stretch">
      {cards.map((card) => {
        const amount = card.price.replace("$", "");
        return (
          <article
            key={card.people}
            className="group h-full rounded-2xl overflow-hidden bg-[#FAF6EE] border border-[#E5D7C3]/75 hover:border-[#BF754C] shadow-[0_26px_54px_-18px_rgba(4,14,12,0.45)] transition-all duration-300 hover:-translate-y-2 text-center flex flex-col"
          >
            <div className="bg-gradient-to-b from-[#1A3832] to-[#132924] px-6 py-5 border-b-2 border-[#BF754C]/65">
              <h3 className="font-display text-xl sm:text-[22px] font-bold text-[#F6F1E7] tracking-tight whitespace-nowrap">
                {card.people}
              </h3>
            </div>
            <div className="relative flex-1 px-6 py-8">
              <div className="inline-flex items-start justify-center leading-none">
                <span className="font-display text-2xl font-bold text-[#BF754C] mt-1.5 mr-1">$</span>
                <span className="font-display text-5xl sm:text-6xl font-bold text-[#203F39] tracking-[-0.03em]">
                  {amount}
                </span>
              </div>
              {card.note ? (
                <p className="relative mt-4 text-sm text-[#43524E] font-medium leading-snug">{card.note}</p>
              ) : null}
            </div>
            <div className="h-[3px] w-full bg-gradient-to-r from-[#203F39]/15 via-[#BF754C]/70 to-[#203F39]/15" />
          </article>
        );
      })}
    </div>
    </Band>
  );
}

function IncludeCards({ items }: { items: IncludeCard[] }) {
  const wide = items.some((item) => item.title.length > 80 || item.detail.length > 180);
  if (wide) {
    return (
      <div className="rounded-3xl bg-white border border-[#849481]/35 shadow-[0_18px_40px_-24px_rgba(32,63,57,0.35)] p-6 sm:p-8 space-y-5">
        {items.map((item) => (
          <div key={item.title}>
            <h3 className="font-display text-lg font-bold text-[#203F39]">{item.title}</h3>
            <p className="mt-2 text-[#455350] leading-relaxed whitespace-pre-line">{item.detail}</p>
          </div>
        ))}
      </div>
    );
  }
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
      {items.map((item) => (
        <article
          key={item.title}
          className="rounded-2xl bg-[#162D29] border border-[#849481]/45 hover:border-[#E5A780]/75 p-6 text-center shadow-[0_18px_36px_-16px_rgba(6,16,14,0.35)] transition-all duration-300 hover:-translate-y-1"
        >
          <h3 className="font-display text-lg font-bold text-[#F6F1E7]">{item.title}</h3>
          <p className="mt-2.5 text-sm text-[#F6F1E7]/80 leading-relaxed">{item.detail}</p>
        </article>
      ))}
    </div>
  );
}

function FaqCards({ items }: { items: FaqPair[] }) {
  const [open, setOpen] = useState(0);
  const mid = Math.ceil(items.length / 2);
  const columns = [items.slice(0, mid), items.slice(mid)];
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 items-start max-w-6xl mx-auto">
      {columns.map((column, columnIndex) => (
        <div key={columnIndex} className="flex flex-col gap-4">
          {column.map((item, index) => {
            const itemIndex = columnIndex === 0 ? index : index + mid;
            const isOpen = open === itemIndex;
            return (
              <div
                key={item.q}
                className={`relative rounded-xl overflow-hidden border-2 bg-white transition-all ${
                  isOpen ? "border-[#BF754C] shadow-[0_18px_36px_-18px_rgba(32,63,57,0.22)]" : "border-[#849481]/50"
                }`}
              >
                <button
                  type="button"
                  onClick={() => setOpen(isOpen ? -1 : itemIndex)}
                  aria-expanded={isOpen}
                  className="w-full px-5 sm:px-6 py-4 flex items-center justify-between gap-4 text-left cursor-pointer"
                >
                  <span className="font-display font-bold text-[15px] sm:text-base leading-snug text-[#203F39]">
                    {item.q}
                  </span>
                  <span
                    className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-transform ${
                      isOpen ? "bg-[#BF754C] text-white rotate-180" : "bg-[#F6F1E7] text-[#203F39]"
                    }`}
                  >
                    <ChevronDown className="w-4 h-4" />
                  </span>
                </button>
                {isOpen ? (
                  <div className="px-5 sm:px-6 pb-5 pt-3.5 text-sm sm:text-[15px] text-[#455350] leading-relaxed border-t border-[#849481]/20">
                    {item.a}
                  </div>
                ) : null}
              </div>
            );
          })}
        </div>
      ))}
    </div>
  );
}

function Heading({ level, text }: { level: string; text: string }) {
  if (level === "h4" || level === "h6") {
    return <h3 className="font-display text-xl font-bold text-[#203F39] text-center">{text}</h3>;
  }
  return (
    <h2 className="font-display text-3xl sm:text-4xl lg:text-[42px] font-bold text-[#203F39] tracking-tight leading-[1.15] text-center">
      {text}
    </h2>
  );
}

export { legacyImageSrc } from "@/lib/legacyImage";

function renderPart(part: Segment, index: number) {
  if (part.kind === "rates") return <RateCards key={index} cards={part.cards} />;
  if (part.kind === "includes") return <IncludeCards key={index} items={part.items} />;
  if (part.kind === "faqs") return <FaqCards key={index} items={part.items} />;
  if (part.kind === "heading") return <Heading key={index} level={part.level} text={part.text} />;
  if (part.kind === "list") {
    return (
      <ul key={index} className="rounded-3xl bg-white border border-[#849481]/35 divide-y divide-[#849481]/20 shadow-[0_18px_40px_-24px_rgba(32,63,57,0.35)]">
        {part.items.map((item) => (
          <li key={item} className="px-6 py-4 text-[#455350] leading-relaxed">
            {item}
          </li>
        ))}
      </ul>
    );
  }
  if (part.kind === "specs") {
    return (
      <div key={index} className="rounded-3xl bg-white border border-[#849481]/35 shadow-[0_18px_40px_-24px_rgba(32,63,57,0.35)] p-6 sm:p-8 space-y-2">
        {part.lines.map((line) => (
          <p key={line} className="text-[#203F39] leading-relaxed">
            {line}
          </p>
        ))}
      </div>
    );
  }
  return (
    <div key={index} className="max-w-3xl mx-auto rounded-3xl bg-[#FDFBF7] border border-[#849481]/45 shadow-[0_18px_40px_-24px_rgba(32,63,57,0.28)] p-6 sm:p-8 space-y-4">
      {part.paragraphs.map((paragraph) => (
        <p key={paragraph} className="text-[#455350] leading-relaxed whitespace-pre-line">
          {paragraph}
        </p>
      ))}
    </div>
  );
}

export function LegacyCopy({ blocks, skipFirstHeading = false }: { blocks: Block[]; skipFirstHeading?: boolean }) {
  const source = skipFirstHeading && /^h[1-6]$/.test(blocks[0]?.type || "") ? blocks.slice(1) : blocks;
  const parts = segment(source);
  return <div className="space-y-12 lg:space-y-16">{parts.map((part, index) => renderPart(part, index))}</div>;
}

export function LegacyImages({ images }: { images: LegacyImage[] }) {
  const ready = images.filter((image) => image.file);
  if (!ready.length) return null;
  return (
    <div className={`mt-16 lg:mt-20 grid gap-6 lg:gap-8 items-stretch ${ready.length === 1 ? "grid-cols-1 max-w-4xl mx-auto" : "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3"}`}>
      {ready.map((image) => (
        <figure
          key={image.file}
          className="rounded-2xl overflow-hidden bg-[#FDFBF7] border border-[#849481]/50 shadow-[0_22px_46px_-22px_rgba(21,43,39,0.28)]"
        >
          <div className="p-2.5 pb-0">
            <div className="aspect-[16/10] rounded-xl overflow-hidden bg-[#152B27]">
              <img src={legacyImageSrc(image.file || "")} alt={image.alt || ""} className="w-full h-full object-cover object-center" />
            </div>
          </div>
          {image.alt ? (
            <figcaption className="px-4 py-3 text-sm text-[#455350] leading-snug whitespace-pre-line">
              {image.alt}
            </figcaption>
          ) : null}
        </figure>
      ))}
    </div>
  );
}
