import type { Metadata } from "next";
import InteriorPage from "@/components/InteriorPage";
import { LegacyCopy, LegacyImages } from "@/components/LegacyCopy";
import record from "../../../scraped/legacy/pages/fishing-charter-faqs.json";

export const metadata: Metadata = {
  title: "Fishing Charter FAQs | New Orleans Style Fishing Charters",
  description: record.title,
};

export default function FaqsPage() {
  return (
    <InteriorPage title={record.blocks[0].text}>
      <LegacyCopy blocks={record.blocks} skipFirstHeading />
      <LegacyImages images={record.images} />
    </InteriorPage>
  );
}
