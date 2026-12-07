import type { Metadata } from "next";
import { Envelope as Mail, MapPin, Phone } from "@phosphor-icons/react/dist/ssr";
import InteriorPage from "@/components/InteriorPage";
import Reveal from "@/components/interior/Reveal";
import LegacyContactForm from "@/components/LegacyContactForm";
import { CompassRoseWatermark } from "@/components/CoastalDecorations";
import { SITE_INFO } from "@/data/charterData";
import { legacyImageSrc } from "@/lib/legacyImage";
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
          <Reveal from="left" className="h-full">
          <div className="group h-[380px] sm:h-[460px] rounded-2xl overflow-hidden bg-[#FDFBF7] border border-[#849481]/50 hover:border-[#BF754C] shadow-[0_22px_46px_-22px_rgba(21,43,39,0.28),0_4px_12px_-4px_rgba(21,43,39,0.08)] hover:shadow-[0_30px_58px_-18px_rgba(21,43,39,0.36)] transition-all duration-300 hover:-translate-y-1 p-2.5">
            <img
              src={legacyImageSrc(photo.file)}
              alt={photo.alt || ""}
              className="w-full h-full object-cover object-center rounded-xl transition-transform duration-700 ease-out group-hover:scale-105"
            />
          </div>
          </Reveal>
        ) : null}

        <Reveal from="right" delay={0.08} className="h-full">
        <div className="relative h-full rounded-2xl overflow-hidden bg-bayou-green text-[#F6F1E7] px-6 py-8 sm:px-8 flex flex-col justify-center shadow-[0_22px_46px_-22px_rgba(21,43,39,0.45)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_30px_58px_-18px_rgba(21,43,39,0.5)]">
          <CompassRoseWatermark color="#E5A780" className="absolute -right-16 -bottom-16 w-64 h-64 opacity-[0.12]" />
          <p className="relative font-display text-2xl sm:text-[28px] font-bold leading-snug">{record.blocks[1].text}</p>
          <ul className="relative mt-6 space-y-3 text-sm sm:text-[15px]">
            <li>
              <a href={SITE_INFO.phoneHref} className="inline-flex items-center gap-2.5 hover:text-[#E5A780] transition-colors">
                <Phone className="w-4 h-4 text-[#E5A780]" />
                {SITE_INFO.phone}
              </a>
            </li>
            <li>
              <a href={`mailto:${SITE_INFO.email}`} className="inline-flex items-center gap-2.5 hover:text-[#E5A780] transition-colors">
                <Mail className="w-4 h-4 text-[#E5A780]" />
                {SITE_INFO.email}
              </a>
            </li>
            <li>
              <a
                href={SITE_INFO.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-start gap-2.5 hover:text-[#E5A780] transition-colors"
              >
                <MapPin className="w-4 h-4 mt-0.5 text-[#E5A780] shrink-0" />
                <span>
                  Joe&apos;s Landing · {SITE_INFO.address}
                </span>
              </a>
            </li>
          </ul>
        </div>
        </Reveal>
      </div>
      <Reveal y={18} delay={0.06}>
        <LegacyContactForm />
      </Reveal>
    </InteriorPage>
  );
}
