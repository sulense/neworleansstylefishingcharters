import type { Metadata } from "next";
import InteriorPage from "@/components/InteriorPage";
import { Band, FramedPhoto, SectionHeading } from "@/components/interior/Frames";
import Reveal from "@/components/interior/Reveal";
import record from "../../../scraped/legacy/pages/louisiana-fishing-trips-charter-info.json";

export const metadata: Metadata = {
  title: "Fishing Charter Info | New Orleans Style Fishing Charters",
  description: record.blocks[10]?.text || record.title,
};

const copy = record.blocks.map((block) => block.text);

const RATES = [
  { people: copy[2], price: copy[3], note: copy[4] },
  { people: copy[5], price: copy[6] },
  { people: copy[7], price: copy[8] },
];

const INCLUDED = [
  { title: copy[16], detail: copy[17] },
  { title: copy[18], detail: copy[19] },
  { title: copy[20], detail: copy[21] },
];

const INCLUDED_ICONS = [
  "/images/art/included/boat-captain.png",
  "/images/art/included/rods-tackle.png",
  "/images/art/included/fish-cleaning.png",
];

export default function CharterInfoPage() {
  const photos = record.images.filter((image) => image.file && !/marina-\d+/i.test(image.file));

  return (
    <InteriorPage title={copy[0]} padBottom={false} flushTop>
      <Band tone="green" seam={false}>
        <SectionHeading title={copy[1]} light />
        <div className="mt-8 lg:mt-11 grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5 lg:gap-6 max-w-6xl mx-auto items-stretch">
          {RATES.map((card, index) => {
            const amount = card.price.replace("$", "");
            return (
              <Reveal key={card.people} className="h-full" y={20} duration={0.5} margin="-40px" delay={index * 0.08}>
              <article
                className="group relative h-full w-full rounded-2xl overflow-hidden bg-[#FAF6EE] text-[#26302E] border border-[#E5D7C3]/75 hover:border-[#BF754C] shadow-[0_26px_54px_-18px_rgba(4,14,12,0.68),0_4px_14px_-4px_rgba(4,14,12,0.28)] hover:shadow-[0_34px_64px_-16px_rgba(4,14,12,0.78),0_0_28px_-6px_rgba(191,117,76,0.28)] transition-all duration-300 ease-out hover:-translate-y-2 flex flex-col text-center"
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
                  <div className={`relative mt-5 w-full min-h-[4.75rem] ${card.note ? "" : "invisible"}`} aria-hidden={card.note ? undefined : true}>
                    <div className="flex items-center justify-center gap-2.5 w-full">
                      <span className="h-px w-10 bg-gradient-to-r from-transparent to-[#849481]/50 group-hover:to-[#BF754C]/60 transition-colors" />
                      <span className="w-1.5 h-1.5 rotate-45 bg-[#BF754C] transition-transform duration-300 group-hover:scale-125" />
                      <span className="h-px w-10 bg-gradient-to-l from-transparent to-[#849481]/50 group-hover:to-[#BF754C]/60 transition-colors" />
                    </div>
                    <p className="mt-4 text-[13px] sm:text-sm text-[#43524E] font-medium tracking-[0.01em] leading-snug">
                      {card.note}
                    </p>
                  </div>
                </div>
                <div className="h-[3px] w-full bg-gradient-to-r from-[#203F39]/15 via-[#BF754C]/70 to-[#203F39]/15 opacity-75 group-hover:opacity-100 transition-opacity" />
              </article>
              </Reveal>
            );
          })}
          <Reveal className="h-full" y={20} duration={0.5} margin="-40px" delay={0.24}>
          <article className="group relative h-full w-full rounded-2xl overflow-hidden bg-[#FAF6EE] text-[#26302E] border border-[#E5D7C3]/75 hover:border-[#BF754C] shadow-[0_26px_54px_-18px_rgba(4,14,12,0.68),0_4px_14px_-4px_rgba(4,14,12,0.28)] hover:shadow-[0_34px_64px_-16px_rgba(4,14,12,0.78),0_0_28px_-6px_rgba(191,117,76,0.28)] transition-all duration-300 ease-out hover:-translate-y-2 flex flex-col text-center">
            <div className="relative flex-1 w-full px-7 pt-8 pb-8 flex flex-col items-center justify-center">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-3 rounded-xl border border-[#849481]/25 group-hover:border-[#BF754C]/35 transition-colors"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_38%,rgba(191,117,76,0.085),transparent_68%)] opacity-70 group-hover:opacity-100 transition-opacity"
              />
              <p className="relative max-w-[15rem] font-display text-lg sm:text-xl font-bold text-[#203F39] tracking-tight leading-snug hyphens-none">
                More than 4 anglers will call for <span className="block mt-1">multi-boat prices.</span>
              </p>
            </div>
            <div className="h-[3px] w-full bg-gradient-to-r from-[#203F39]/15 via-[#BF754C]/70 to-[#203F39]/15 opacity-75 group-hover:opacity-100 transition-opacity" />
          </article>
          </Reveal>
        </div>
      </Band>

      <section className="relative z-10 pt-16 lg:pt-20 pb-28 lg:pb-36">
        <SectionHeading title={copy[9]} />
        {photos.length ? (
          <div className="mt-8 lg:mt-11 grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 max-w-5xl mx-auto">
            {photos.map((image, index) => (
              <FramedPhoto key={image.file} file={image.file || ""} alt={image.alt || ""} contain aspect="aspect-square" delay={index * 0.08} />
            ))}
          </div>
        ) : null}
        <Reveal className="mt-8 lg:mt-10 max-w-3xl mx-auto space-y-4 text-center">
          <p className="font-display text-xl sm:text-2xl text-[#203F39] leading-snug">{copy[10]}</p>
          <p className="text-[15px] sm:text-base text-[#455350] leading-[1.75]">{copy[13]}</p>
          <p className="text-[15px] sm:text-base text-[#455350] leading-[1.75]">{copy[14]}</p>
        </Reveal>
        <div className="mt-8 lg:mt-10 grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 max-w-5xl mx-auto items-stretch">
          <Reveal className="h-full" y={18} duration={0.5} margin="-40px">
          <article className="h-full rounded-2xl bg-[#FDFBF7] border border-[#849481]/50 hover:border-[#BF754C] shadow-[0_22px_46px_-22px_rgba(21,43,39,0.28)] hover:shadow-[0_30px_58px_-18px_rgba(21,43,39,0.36)] transition-all duration-300 hover:-translate-y-1 p-6 sm:p-7 text-center">
            <p className="text-[15px] sm:text-base text-[#455350] leading-relaxed">{copy[11]}</p>
          </article>
          </Reveal>
          <Reveal className="h-full" y={18} duration={0.5} margin="-40px" delay={0.08}>
          <article className="h-full rounded-2xl bg-[#152B27] text-[#F6F1E7] shadow-[0_22px_46px_-22px_rgba(21,43,39,0.45)] hover:shadow-[0_30px_58px_-18px_rgba(21,43,39,0.55)] transition-all duration-300 hover:-translate-y-1 p-6 sm:p-7 text-center">
            <p className="text-[15px] sm:text-base leading-relaxed">{copy[12]}</p>
          </article>
          </Reveal>
        </div>
      </section>

      <Band tone="green" wave={false}>
        <SectionHeading title={copy[15]} light />
        <div className="mt-8 lg:mt-11 grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 max-w-5xl mx-auto items-stretch">
          {INCLUDED.map((item, index) => (
            <Reveal key={item.title} className="h-full" y={16} duration={0.5} margin="-40px" delay={index * 0.08}>
            <article
              className="group h-full rounded-2xl bg-[#162D29]/85 border border-[#849481]/45 hover:border-[#E5A780]/75 p-7 text-center flex flex-col items-center shadow-[0_18px_36px_-16px_rgba(6,16,14,0.4)] transition-all duration-300 hover:-translate-y-1"
            >
              <img
                src={INCLUDED_ICONS[index]}
                alt=""
                aria-hidden="true"
                width={96}
                height={96}
                className="w-24 h-24 mb-5 rounded-full shadow-[0_14px_28px_-12px_rgba(0,0,0,0.65)] ring-1 ring-[#E5A780]/25 group-hover:ring-[#E5A780]/70 transition-all duration-300 group-hover:scale-105 group-hover:-rotate-3"
              />
              <h3 className="font-display text-xl font-bold text-[#F6F1E7]">{item.title}</h3>
              <div className="mt-3 h-[2px] w-10 rounded-full bg-[#BF754C] group-hover:w-16 transition-all duration-300" />
              <p className="mt-3 text-sm sm:text-[15px] text-[#F6F1E7]/80 leading-relaxed">{item.detail}</p>
            </article>
            </Reveal>
          ))}
        </div>
      </Band>
    </InteriorPage>
  );
}
