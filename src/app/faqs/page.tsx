import type { Metadata } from "next";
import Link from "next/link";
import InteriorPage from "@/components/InteriorPage";
import FaqAccordion, { type FaqPair } from "@/components/interior/FaqAccordion";
import { Band, FramedPhoto, SectionHeading } from "@/components/interior/Frames";
import record from "../../../scraped/legacy/pages/fishing-charter-faqs.json";

export const metadata: Metadata = {
  title: "Fishing Charter FAQs | New Orleans Style Fishing Charters",
  description: record.title,
};

type Block = { type: string; text: string };
type Section = { title: string; items: FaqPair[] };
type Rate = { people: string; price: string; note?: string };

function parseFaqs(blocks: Block[]) {
  const sections: Section[] = [];
  const rates: Rate[] = [];
  let current: Section | null = null;

  for (let index = 0; index < blocks.length; index += 1) {
    const block = blocks[index];
    if (block.type === "h1") continue;

    if (block.type === "h2") {
      current = { title: block.text, items: [] };
      sections.push(current);
      continue;
    }

    const answer = blocks[index + 1];
    if (block.type === "p" && block.text.startsWith("Q:") && answer?.type === "p" && answer.text.startsWith("A:") && current) {
      current.items.push({
        q: block.text.replace(/^Q:\s*/, ""),
        a: answer.text.replace(/^A:\s*/, ""),
      });
      index += 1;
      continue;
    }

    if (block.type === "h4" && answer?.type === "h3" && answer.text.startsWith("$")) {
      const rate: Rate = { people: block.text, price: answer.text };
      index += 2;
      if (blocks[index]?.type === "p" && /All Inclusive/.test(blocks[index].text)) {
        rate.note = blocks[index].text;
      } else {
        index -= 1;
      }
      rates.push(rate);
    }
  }

  return { sections, rates };
}

const { sections, rates } = parseFaqs(record.blocks);
const photo = record.images.find((image) => image.file);

export default function FaqsPage() {
  const [logistics, ...rest] = sections;

  return (
    <InteriorPage title={record.blocks[0].text} padBottom={false}>
      {logistics ? (
        <section>
          <SectionHeading title={logistics.title} />
          <div className="mt-8 lg:mt-10">
            <FaqAccordion items={logistics.items} startOpen />
          </div>
        </section>
      ) : null}

      {photo?.file ? (
        <div className="max-w-md mx-auto pt-16 lg:pt-20">
          <FramedPhoto file={photo.file} alt={photo.alt || ""} aspect="aspect-[3/4]" />
        </div>
      ) : null}

      {rest.map((section) => (
        <section key={section.title} className="pt-16 lg:pt-20">
          <SectionHeading title={section.title} />
          <div className="mt-8 lg:mt-10">
            <FaqAccordion items={section.items} />
          </div>
        </section>
      ))}

      {rates.length ? (
        <Band tone="green" className="mt-16 lg:mt-20" wave={false}>
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5 lg:gap-6 max-w-5xl mx-auto items-stretch">
            {rates.map((card) => {
              const amount = card.price.replace("$", "");
              return (
                <Link
                  key={card.people}
                  href="/contact"
                  className="group relative h-full w-full rounded-2xl overflow-hidden bg-[#FAF6EE] text-[#26302E] border border-[#E5D7C3]/75 hover:border-[#BF754C] shadow-[0_26px_54px_-18px_rgba(4,14,12,0.68),0_4px_14px_-4px_rgba(4,14,12,0.28)] hover:shadow-[0_34px_64px_-16px_rgba(4,14,12,0.78),0_0_28px_-6px_rgba(191,117,76,0.28)] transition-all duration-300 ease-out hover:-translate-y-2 flex flex-col text-center cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#E5A780]"
                >
                  <div className="relative w-full bg-gradient-to-b from-[#1A3832] to-[#132924] px-6 py-5 border-b-2 border-[#BF754C]/65 group-hover:border-[#BF754C] transition-colors">
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#E5A780]/50 to-transparent"
                    />
                    <h3 className="font-display text-xl sm:text-[22px] font-bold text-[#F6F1E7] group-hover:text-[#F4D5B8] transition-colors tracking-tight leading-none whitespace-nowrap">
                      {card.people}
                    </h3>
                  </div>
                  <div className="relative flex-1 w-full px-7 pt-8 pb-8 flex flex-col items-center justify-center">
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-3 rounded-xl border border-[#849481]/25 group-hover:border-[#BF754C]/35 transition-colors"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_38%,rgba(191,117,76,0.085),transparent_68%)] opacity-70 group-hover:opacity-100 transition-opacity"
                    />
                    <div className="relative inline-flex items-start justify-center leading-none whitespace-nowrap">
                      <span className="font-display text-2xl sm:text-[27px] font-bold text-[#BF754C] mt-1.5 mr-1">$</span>
                      <span className="font-display text-[48px] xl:text-[58px] font-bold text-[#203F39] tracking-[-0.03em]">
                        {amount}
                      </span>
                    </div>
                    <div aria-hidden="true" className="relative mt-5 flex items-center justify-center gap-2.5 w-full">
                      <span className="h-px w-10 bg-gradient-to-r from-transparent to-[#849481]/50 group-hover:to-[#BF754C]/60 transition-colors" />
                      <span className="w-1.5 h-1.5 rotate-45 bg-[#BF754C] transition-transform duration-300 group-hover:scale-125" />
                      <span className="h-px w-10 bg-gradient-to-l from-transparent to-[#849481]/50 group-hover:to-[#BF754C]/60 transition-colors" />
                    </div>
                    <p className="relative mt-4 text-[13px] sm:text-sm text-[#43524E] font-medium tracking-[0.01em] leading-none whitespace-nowrap">
                      Private 5-hour fishing charter.
                    </p>
                  </div>
                  <div className="h-[3px] w-full bg-gradient-to-r from-[#203F39]/15 via-[#BF754C]/70 to-[#203F39]/15 opacity-75 group-hover:opacity-100 transition-opacity" />
                </Link>
              );
            })}
          </div>
          {rates.some((card) => card.note) ? (
            <p className="mt-8 text-center text-sm sm:text-base text-[#E5A780]">
              {rates.find((card) => card.note)?.note}
            </p>
          ) : null}
        </Band>
      ) : null}
    </InteriorPage>
  );
}
