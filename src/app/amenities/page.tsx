import type { Metadata } from "next";
import Link from "next/link";
import InteriorPage from "@/components/InteriorPage";
import TestimonialsSection from "@/components/TestimonialsSection";
import PhotoView from "@/components/interior/PhotoView";
import { Band, ChipRow, FramedPhoto, GuestHousePanel, LODGING_ICONS, LinkedCopy, SectionHeading } from "@/components/interior/Frames";
import { legacyImageSrc } from "@/lib/legacyImage";
import record from "../../../scraped/legacy/pages/amenities.json";
import lodging from "../../../scraped/legacy/pages/lodging.json";

export const metadata: Metadata = {
  title: "Amenities | New Orleans Style Fishing Charters",
  description: record.blocks[2]?.text || record.title,
};

const copy = record.blocks.map((block) => block.text);

function AmenityCard({
  title,
  subtitle,
  body,
  extra,
  file,
  contain = false,
}: {
  title: string;
  subtitle?: string;
  body: string;
  extra?: string;
  file: string;
  contain?: boolean;
}) {
  return (
    <article className="group h-full rounded-2xl overflow-hidden bg-[#FDFBF7] border border-[#849481]/50 hover:border-[#BF754C]/85 shadow-[0_22px_46px_-22px_rgba(21,43,39,0.28),0_4px_12px_-4px_rgba(21,43,39,0.08)] hover:shadow-[0_30px_58px_-18px_rgba(21,43,39,0.36)] transition-all duration-300 hover:-translate-y-1 flex flex-col">
      <div className="p-2.5 pb-0">
        <div className={`aspect-[16/10] rounded-xl overflow-hidden ${contain ? "bg-[#F4EFE6]" : "bg-[#152B27]"}`}>
          <PhotoView
            src={legacyImageSrc(file)}
            alt={title}
            className={`w-full h-full ${contain ? "object-contain" : "object-cover"} object-center transition-transform duration-700 group-hover:scale-[1.03]`}
          />
        </div>
      </div>
      <div className="px-6 sm:px-7 pt-6 pb-7 flex-1 flex flex-col text-center">
        <h2 className="font-display text-2xl font-bold text-[#203F39] group-hover:text-[#BF754C] transition-colors">{title}</h2>
        <div className="mx-auto mt-3 h-[2px] w-10 rounded-full bg-[#BF754C]/65 group-hover:w-16 group-hover:bg-[#BF754C] transition-all duration-300" />
        {subtitle ? <h3 className="mt-4 font-display text-lg font-bold text-[#203F39]">{subtitle}</h3> : null}
        <p className="mt-3.5 text-sm sm:text-[15px] text-[#455350] leading-[1.7]">{body}</p>
        {extra ? (
          <div className="mt-4 rounded-xl bg-[#F6F1E7] px-4 py-3.5 text-center">
            <LinkedCopy text={extra} className="text-sm text-[#203F39] leading-relaxed" />
          </div>
        ) : null}
      </div>
      <div className="h-1 w-full bg-gradient-to-r from-[#203F39] via-[#BF754C] to-[#849481] opacity-75 group-hover:opacity-100" />
    </article>
  );
}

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
        <p className="mt-6 max-w-3xl mx-auto text-center text-base sm:text-lg text-[#455350] leading-[1.75]">{copy[2]}</p>
      </section>

      <div className="mt-12 lg:mt-16 grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8 items-stretch">
        <AmenityCard title={copy[3]} body={copy[4]} extra={copy[5]} file={plate.file} />
        <AmenityCard title={copy[6]} subtitle={copy[7]} body={copy[8]} file={van.file} contain />
        <AmenityCard title={copy[9]} subtitle={copy[10]} body={copy[11]} extra={copy[12]} file={dock.file} />
      </div>

      <section className="pt-16 lg:pt-20">
        <SectionHeading title={copy[13]} />
        <p className="mt-4 max-w-3xl mx-auto text-center text-[15px] sm:text-base text-[#455350] leading-relaxed">{copy[14]}</p>
        <ChipRow items={amenities} icons={LODGING_ICONS} />
        <p className="mt-8 text-center">
          <Link href="/lodging" className="text-[#203F39] underline decoration-[#BF754C] underline-offset-4 hover:text-[#BF754C]">
            {copy[20]}
          </Link>
        </p>
      </section>
      <Band tone="sage" className="mt-16 lg:mt-20">
        {housePhotos.length ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 max-w-5xl mx-auto">
            {housePhotos.map((image) => (
              <FramedPhoto key={image?.file} file={image?.file || ""} alt={image?.alt} />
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
        <Link
          href="/lodging"
          className="btn-copper mt-8 lg:mt-10 flex w-fit mx-auto items-center justify-center px-7 py-3.5 rounded-xl text-white text-sm font-extrabold uppercase tracking-wider"
        >
          {copy[31]}
        </Link>
      </Band>
    </InteriorPage>
  );
}
