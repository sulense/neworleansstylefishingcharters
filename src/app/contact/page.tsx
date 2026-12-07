import type { Metadata } from "next";
import InteriorPage from "@/components/InteriorPage";
import { legacyImageSrc } from "@/lib/legacyImage";
import LegacyContactForm from "@/components/LegacyContactForm";
import { CompassRoseWatermark } from "@/components/CoastalDecorations";
import record from "../../../scraped/legacy/pages/contact-us.json";

export const metadata: Metadata = {
  title: "Contact Us | New Orleans Style Fishing Charters",
  description: record.blocks[1]?.text || record.title,
};

export default function ContactPage() {
  const photo = record.images[0];

  return (
    <InteriorPage title={record.blocks[0].text}>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8 items-stretch">
        {photo?.file ? (
          <div className="group h-[380px] sm:h-[460px] rounded-2xl overflow-hidden bg-[#FDFBF7] border border-[#849481]/50 hover:border-[#BF754C] shadow-[0_22px_46px_-22px_rgba(21,43,39,0.28),0_4px_12px_-4px_rgba(21,43,39,0.08)] transition-all duration-300 hover:-translate-y-1 p-2.5">
            <img
              src={legacyImageSrc(photo.file)}
              alt={photo.alt || ""}
              className="w-full h-full object-cover object-[center_18%] rounded-xl transition-transform duration-700 group-hover:scale-[1.03]"
            />
          </div>
        ) : null}
        <div className="relative min-h-[240px] lg:h-full rounded-2xl overflow-hidden bg-bayou-green text-[#F6F1E7] px-6 py-10 sm:px-10 flex items-center shadow-[0_22px_46px_-22px_rgba(21,43,39,0.45)]">
          <CompassRoseWatermark
            color="#E5A780"
            className="absolute -right-16 -bottom-16 w-64 h-64 opacity-[0.12]"
          />
          <p className="relative font-display text-2xl sm:text-[30px] font-bold leading-snug">{record.blocks[1].text}</p>
        </div>
      </div>
      <LegacyContactForm />
    </InteriorPage>
  );
}
