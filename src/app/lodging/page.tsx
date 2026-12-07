import type { Metadata } from "next";
import InteriorPage from "@/components/InteriorPage";
import { Band, ChipRow, GuestHousePanel, LODGING_ICONS, PhotoGrid, SectionHeading } from "@/components/interior/Frames";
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
    <InteriorPage title={copy[0]} lede={copy[1]}>
      <section>
        <SectionHeading title={copy[2]} />
        <ChipRow items={amenities} icons={LODGING_ICONS} />
      </section>

      <Band tone="sage" className="mt-16 lg:mt-20">
        <GuestHousePanel
          houseLine={copy[8]}
          masterTitle={copy[9]}
          masterBeds={[copy[10], copy[11], copy[12]]}
          secondTitle={copy[13]}
          secondBeds={[copy[14], copy[11]]}
          rates={[copy[15], copy[16]]}
        />
      </Band>

      <section className="py-16 lg:py-20">
        <PhotoGrid images={gallery} />
      </section>
    </InteriorPage>
  );
}
