import type { Metadata } from "next";
import { MapPin, NavigationArrow as Navigation, ArrowSquareOut as ExternalLink } from "@phosphor-icons/react/dist/ssr";
import InteriorPage from "@/components/InteriorPage";
import Reveal from "@/components/interior/Reveal";
import { SITE_INFO } from "@/data/charterData";
import record from "../../../scraped/legacy/pages/new-orleans-fishing-location.json";

export const metadata: Metadata = {
  title: "Location Map & Directions | New Orleans Style Fishing Charters",
  description: record.blocks[1]?.text || record.title,
};

const copy = record.blocks.map((block) => block.text);
const steps = copy.slice(3, 13);

export default function LocationPage() {
  return (
    <InteriorPage title={copy[0]} lede={copy[1]}>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10 items-stretch">
        <Reveal from="left" className="flex flex-col">
          <h2 className="font-display text-2xl sm:text-3xl lg:text-[35px] font-bold text-[#203F39] tracking-tight leading-[1.16]">
            {copy[2]}
          </h2>
          <ol className="mt-6 flex-1 rounded-2xl overflow-hidden bg-[#FDFBF7] border border-[#849481]/50 shadow-[0_22px_46px_-22px_rgba(21,43,39,0.28)]">
            {steps.map((step, index) => (
              <li key={step} className="flex gap-4 px-4 sm:px-5 py-4 border-b border-[#849481]/20 last:border-b-0">
                <span className="w-8 h-8 rounded-full bg-[#203F39] text-[#E5A780] font-display text-sm font-bold flex items-center justify-center shrink-0">
                  {index + 1}
                </span>
                <p className="pt-1 text-sm sm:text-[15px] text-[#455350] leading-relaxed">{step}</p>
              </li>
            ))}
          </ol>
        </Reveal>

        <Reveal from="right" delay={0.08} className="flex flex-col gap-4 lg:gap-6">
          <div className="relative flex-1 min-h-[420px] sm:min-h-[520px] rounded-2xl overflow-hidden border-2 border-[#849481]/60 shadow-[0_24px_50px_-18px_rgba(32,63,57,0.28)] bg-[#1D3530]">
            <iframe
              title={copy[13]}
              src={record.mapEmbed}
              loading="lazy"
              allowFullScreen
              referrerPolicy="no-referrer-when-downgrade"
              className="absolute inset-0 w-full h-full border-0"
            />
            <a
              href={SITE_INFO.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="absolute bottom-3.5 left-3.5 z-10 inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#152B27]/90 hover:bg-[#BF754C] backdrop-blur-md text-[#F6F1E7] text-xs font-bold border border-[#F6F1E7]/25 shadow-lg transition-colors"
            >
              <MapPin className="w-3.5 h-3.5 text-[#E5A780]" />
              <span>Open in Google Maps</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>

          <div className="rounded-2xl bg-[#152B27] text-[#F6F1E7] px-5 py-5 sm:px-6 text-center shadow-[0_22px_46px_-22px_rgba(21,43,39,0.45)]">
            <p className="text-sm sm:text-[15px] leading-relaxed">{copy[13]}</p>
            <a
              href={SITE_INFO.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-copper mt-4 inline-flex items-center justify-center gap-2 text-white px-6 py-3.5 rounded-xl text-sm font-extrabold uppercase tracking-wider"
            >
              <Navigation className="w-4 h-4" />
              Get Directions
            </a>
          </div>
        </Reveal>
      </div>
    </InteriorPage>
  );
}
