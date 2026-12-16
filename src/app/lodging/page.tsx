import type { Metadata } from "next";
import InteriorPage from "@/components/InteriorPage";
import TestimonialsSection from "@/components/TestimonialsSection";
import LodgingStay from "@/components/interior/LodgingStay";
import { LODGING_ICONS } from "@/components/interior/Frames";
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
    <InteriorPage
      title={copy[0]}
      lede={`${copy[1]} ${copy[8]}. ${copy[4]}.`}
      after={<TestimonialsSection />}
    >
      <LodgingStay
        images={gallery}
        amenities={amenities}
        icons={LODGING_ICONS}
        houseLine={copy[8]}
        masterTitle={copy[9]}
        masterBeds={[copy[10], copy[11], copy[12]]}
        secondTitle={copy[13]}
        secondBeds={[copy[14], copy[11]]}
        rate={copy[15]}
        cleaning={copy[16]}
      />
    </InteriorPage>
  );
}
