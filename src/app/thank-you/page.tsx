import type { Metadata } from "next";
import InteriorPage from "@/components/InteriorPage";
import Reveal from "@/components/interior/Reveal";
import record from "../../../scraped/legacy/pages/thank-you.json";

export const metadata: Metadata = {
  title: "Thank You | New Orleans Style Fishing Charters",
};

export default function ThankYouPage() {
  return (
    <InteriorPage title={record.blocks[0].text}>
      <Reveal className="max-w-xl mx-auto rounded-3xl bg-[#FDFBF7] border border-[#849481]/50 shadow-[0_22px_46px_-22px_rgba(21,43,39,0.28)] px-8 py-12 text-center">
        <div className="mx-auto h-[2px] w-12 rounded-full bg-[#BF754C]" />
        <h2 className="mt-6 font-display text-3xl font-bold text-[#203F39]">{record.blocks[1].text}</h2>
        <p className="mt-3 text-lg text-[#455350] leading-relaxed">{record.blocks[2].text}</p>
      </Reveal>
    </InteriorPage>
  );
}
