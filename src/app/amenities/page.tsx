import type { Metadata } from "next";
import Link from "next/link";
import InteriorPage from "@/components/InteriorPage";
import TestimonialsSection from "@/components/TestimonialsSection";
import Reveal from "@/components/interior/Reveal";
import HangingAmenityRow from "@/components/interior/HangingAmenityRow";
import { FramedPhoto, SectionHeading } from "@/components/interior/Frames";
import record from "../../../scraped/legacy/pages/amenities.json";
import lodging from "../../../scraped/legacy/pages/lodging.json";

export const metadata: Metadata = {
  title: "Amenities | New Orleans Style Fishing Charters",
  description: record.blocks[2]?.text || record.title,
};

const copy = record.blocks.map((block) => block.text);

export default function AmenitiesPage() {
  const notes = copy.slice(15, 20);
  const [plate, van, dock] = record.images;
  const below = [
    lodging.images.find((image) => /exterior/i.test(image.alt || "")),
    lodging.images.find((image) => /^bedroom/i.test(image.alt || "")),
    lodging.images.find((image) => /kitchen/i.test(image.alt || "")),
  ].filter((image) => image?.file);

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
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-2 lg:gap-12">
          <div className="grid gap-3">
            <FramedPhoto
              src="/images/real/guest-house-living.jpg"
              alt="Living Room in New Orleans Style Fishing Charters Guest House"
              aspect="aspect-[16/10]"
            />
            <div className="grid grid-cols-3 gap-2 sm:gap-3">
              {below.map((image, index) => (
                <FramedPhoto key={image?.file} file={image?.file || ""} alt={image?.alt} aspect="aspect-[4/3]" compact delay={index * 0.08} />
              ))}
            </div>
          </div>
          <div>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#203F39] tracking-tight">{copy[13]}</h2>
            <p className="mt-4 text-[15px] sm:text-base text-[#455350] leading-relaxed">{copy[14]}</p>
            <p className="mt-3 text-[15px] sm:text-base text-[#455350] leading-relaxed">{copy[21]}</p>
            <ul className="mt-5 space-y-2.5">
              {notes.map((note) => (
                <li key={note} className="flex items-start gap-3 text-[15px] text-[#26302E] leading-snug">
                  <span className="mt-[0.5rem] h-1.5 w-1.5 shrink-0 rotate-45 bg-[#BF754C]" />
                  <span>{note}</span>
                </li>
              ))}
            </ul>
            <p className="mt-5 text-sm italic leading-relaxed text-[#455350]">{copy[29]}</p>
            <p className="mt-1 text-sm italic leading-relaxed text-[#455350]">{copy[30]}</p>
            <Link
              href="/lodging"
              className="btn-copper mt-6 inline-flex min-h-11 w-full max-w-full items-center justify-center rounded-xl px-5 py-3.5 text-center text-sm font-extrabold leading-snug text-white sm:w-auto sm:px-7 sm:text-[15px]"
            >
              {copy[20]}
            </Link>
          </div>
        </div>
      </section>
    </InteriorPage>
  );
}
