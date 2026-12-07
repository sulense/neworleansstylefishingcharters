import type { Metadata } from "next";
import Link from "next/link";
import InteriorPage from "@/components/InteriorPage";
import TestimonialsSection from "@/components/TestimonialsSection";
import Reveal from "@/components/interior/Reveal";
import HangingAmenityRow from "@/components/interior/HangingAmenityRow";
import { Band, ChipRow, FramedPhoto, GuestHousePanel, LODGING_ICONS, SectionHeading } from "@/components/interior/Frames";
import record from "../../../scraped/legacy/pages/amenities.json";
import lodging from "../../../scraped/legacy/pages/lodging.json";

export const metadata: Metadata = {
  title: "Amenities | New Orleans Style Fishing Charters",
  description: record.blocks[2]?.text || record.title,
};

const copy = record.blocks.map((block) => block.text);

export default function AmenitiesPage() {
  const amenities = copy.slice(15, 20);
  const [plate, van, dock] = record.images;
  const living = lodging.images.find((image) => /living room/i.test(image.alt || ""));
  const bedroom = lodging.images.find((image) => /^bedroom/i.test(image.alt || ""));
  const housePhotos = [living, bedroom].filter((image) => image?.file);

  return (
    <InteriorPage title={copy[0]} after={<TestimonialsSection />}>
      <section>
        <SectionHeading title={copy[1]} />
        <Reveal delay={0.06}>
          <p className="mt-6 max-w-3xl mx-auto text-center text-base sm:text-lg text-[#455350] leading-[1.75]">{copy[2]}</p>
        </Reveal>
      </section>

      <HangingAmenityRow
        cards={[
          { title: copy[3], body: copy[4], extra: copy[5], file: plate.file },
          { title: copy[6], subtitle: copy[7], body: copy[8], file: van.file, contain: true },
          { title: copy[9], subtitle: copy[10], body: copy[11], extra: copy[12], file: dock.file },
        ]}
      />

      <section className="pt-16 lg:pt-20">
        <SectionHeading title={copy[13]} />
        <Reveal delay={0.06}>
          <p className="mt-4 max-w-3xl mx-auto text-center text-[15px] sm:text-base text-[#455350] leading-relaxed">{copy[14]}</p>
        </Reveal>
        <ChipRow items={amenities} icons={LODGING_ICONS} />
        <Link
          href="/lodging"
          className="btn-copper mt-8 mx-auto flex w-fit max-w-full items-center justify-center px-7 py-3.5 rounded-xl text-white text-sm sm:text-[15px] font-extrabold text-center"
        >
          {copy[20]}
        </Link>
      </section>
      <Band tone="sage" className="mt-16 lg:mt-20">
        {housePhotos.length ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 max-w-5xl mx-auto">
            {housePhotos.map((image, index) => (
              <FramedPhoto key={image?.file} file={image?.file || ""} alt={image?.alt} delay={index * 0.08} />
            ))}
          </div>
        ) : null}
        <div className={housePhotos.length ? "mt-8 lg:mt-10" : ""}>
          <GuestHousePanel
            houseLine={copy[21]}
            masterTitle={copy[22]}
            masterBeds={[copy[23], copy[24], copy[25]]}
            secondTitle={copy[26]}
            secondBeds={[copy[27], copy[24]]}
            rates={[copy[29], copy[30]]}
          />
        </div>
        <Reveal>
          <Link
            href="/lodging"
            className="btn-copper mt-8 lg:mt-10 flex w-fit mx-auto items-center justify-center px-7 py-3.5 rounded-xl text-white text-sm font-extrabold uppercase tracking-wider"
          >
            {copy[31]}
          </Link>
        </Reveal>
      </Band>
    </InteriorPage>
  );
}
