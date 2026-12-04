import type { Metadata } from "next";
import InteriorPage from "@/components/InteriorPage";
import LocationSection from "@/components/LocationSection";
import { SITE_INFO } from "@/data/charterData";

export const metadata: Metadata = {
  title: "Location | New Orleans Style Fishing Charters",
  description:
    "Charters leave Joe's Landing in Lafitte, about 20 miles south of New Orleans. Round-trip transportation is available.",
};

export default function LocationPage() {
  return (
    <InteriorPage
      eyebrow="Joe's Landing · Lafitte"
      title="Where We Launch"
      lede="All charters leave Joe's Landing in Barataria, about 20 miles and 35 to 45 minutes south of downtown New Orleans."
    >
      <div className="-mx-4 sm:-mx-6 lg:-mx-8">
        <LocationSection />
      </div>
      <div className="mt-2 rounded-2xl bg-white border border-[#849481]/35 p-6">
        <h2 className="font-display text-2xl font-bold text-[#203F39]">Getting here without a car</h2>
        <p className="mt-3 text-[#455350] leading-relaxed">
          Uber and Lyft can drop you off, but return rides from Lafitte are usually out of range.
          Call {SITE_INFO.transportPartner.contact} at Gone Fishing Transportation,{" "}
          <a href={SITE_INFO.transportPartner.phoneHref} className="font-bold text-[#203F39] hover:text-[#BF754C]">
            {SITE_INFO.transportPartner.phone}
          </a>
          , and mention Captain Jason for round-trip service from New Orleans.
        </p>
        <p className="mt-3 text-sm text-[#455350]">{SITE_INFO.address}</p>
      </div>
    </InteriorPage>
  );
}
