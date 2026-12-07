import type { Metadata } from "next";
import InteriorPage from "@/components/InteriorPage";
import { LegacyCopy } from "@/components/LegacyCopy";
import { legacyImageSrc } from "@/lib/legacyImage";
import record from "../../../scraped/legacy/pages/privacy-policy.json";

export const metadata: Metadata = {
  title: "Privacy Policy | New Orleans Style Fishing Charters",
  description: record.blocks[1]?.text || record.title,
};

export default function PrivacyPolicyPage() {
  return (
    <InteriorPage title={record.blocks[0].text}>
      <LegacyCopy blocks={record.blocks} skipFirstHeading />
      <img
        src={legacyImageSrc("scraped/legacy/images/4b887fd0-Jason-circle-1.png")}
        alt=""
        className="mt-12 lg:mt-16 mx-auto w-28 h-28 rounded-full object-cover ring-2 ring-[#BF754C]/55 shadow-[0_16px_30px_-16px_rgba(21,43,39,0.55)]"
      />
    </InteriorPage>
  );
}
