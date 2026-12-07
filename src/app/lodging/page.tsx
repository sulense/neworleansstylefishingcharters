import type { Metadata } from "next";
import InteriorPage from "@/components/InteriorPage";
import TestimonialsSection from "@/components/TestimonialsSection";
import { ChipRow, GuestHousePanel, LODGING_ICONS, PhotoGrid, SectionHeading } from "@/components/interior/Frames";
import Reveal from "@/components/interior/Reveal";
import record from "../../../scraped/legacy/pages/lodging.json";

export const metadata: Metadata = {
  title: "Lodging | New Orleans Style Fishing Charters",
  description: record.blocks[1]?.text || record.title,
};

const copy = record.blocks.map((block) => block.text);

export default function LodgingPage() {
  const amenities = copy.slice(3, 8);
  const gallery = record.images.filter((image) => image.file);

  return (
    <InteriorPage title={copy[0]} lede={copy[1]} after={<TestimonialsSection />}>
      <GuestHousePanel
        houseLine={copy[8]}
        masterTitle={copy[9]}
        masterBeds={[copy[10], copy[11], copy[12]]}
        secondTitle={copy[13]}
        secondBeds={[copy[14], copy[11]]}
      />

      <section className="pt-16 lg:pt-20">
        <SectionHeading title={copy[2]} />
        <ChipRow items={amenities} icons={LODGING_ICONS} />
      </section>

      <Reveal>
        <section className="max-w-3xl mx-auto pt-16 lg:pt-20 text-center">
          <p className="text-balance font-display text-xl sm:text-2xl font-bold text-[#203F39] leading-snug">{copy[15]}</p>
          <p className="mt-3 text-sm sm:text-[15px] text-[#455350] leading-relaxed">{copy[16]}</p>
        </section>
      </Reveal>

      <section className="py-16 lg:py-20">
        <PhotoGrid images={gallery} captions={false} />
      </section>
    </InteriorPage>
  );
}
