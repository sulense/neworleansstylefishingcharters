import type { ReactNode } from "react";
import Link from "next/link";
import { CalendarCheck, Phone } from "@phosphor-icons/react/dist/ssr";
import Navbar from "@/components/Navbar";
import SiteFooter from "@/components/SiteFooter";
import AnimatedFishingRopeDivider from "@/components/AnimatedFishingRopeDivider";
import {
  BayouStampWatermark,
  CoastalWaveDivider,
  CompassRoseWatermark,
  MarshHorizonSilhouette,
  NauticalChartOverlay,
} from "@/components/CoastalDecorations";
import { SITE_INFO } from "@/data/charterData";
import Reveal from "@/components/interior/Reveal";

interface InteriorPageProps {
  eyebrow?: string;
  title: string;
  lede?: string;
  children?: ReactNode;
  after?: ReactNode;
  padBottom?: boolean;
  flushTop?: boolean;
}

export default function InteriorPage({ eyebrow, title, lede, children, after, padBottom = true, flushTop = false }: InteriorPageProps) {
  return (
    <div className="relative min-h-screen flex flex-col bg-oyster-cream text-[#26302E] overflow-x-clip">
      <Navbar />

      <main className="relative flex-1">
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <NauticalChartOverlay dark={false} />
        </div>
        <header className="relative z-20 pt-44 sm:pt-48 pb-28 lg:pb-36">
          <CompassRoseWatermark
            color="#203F39"
            className="absolute -top-10 -right-24 w-[380px] h-[380px] opacity-[0.05] hidden md:block"
          />
          <BayouStampWatermark className="animate-float-stamp hidden lg:block absolute top-28 left-8 w-36 h-36 text-[#849481] opacity-[0.1]" />
          <MarshHorizonSilhouette
            color="#203F39"
            className="pointer-events-none absolute bottom-6 inset-x-0 h-28 opacity-55"
          />
          <img
            src="/images/art/marsh-cattails.png"
            alt=""
            aria-hidden="true"
            className="animate-marsh-sway hidden 2xl:block pointer-events-none select-none absolute bottom-2 -left-8 w-40 opacity-65"
          />
          <div className="hidden 2xl:block pointer-events-none absolute bottom-2 -right-8 w-40 -scale-x-100">
            <img
              src="/images/art/marsh-cattails.png"
              alt=""
              aria-hidden="true"
              className="animate-marsh-sway-delayed w-full select-none opacity-65"
            />
          </div>
          <CoastalWaveDivider
            fillColor="#203F39"
            midColor="#3B5D54"
            backColor="#849481"
            crestColor="#E5A780"
            className="absolute -bottom-px inset-x-0 z-20"
          />
          <Reveal mode="mount" y={18} duration={0.6} className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 text-center">
            {eyebrow ? (
              <span className="block text-xs uppercase tracking-[0.22em] font-bold text-[#BF754C]">
                {eyebrow}
              </span>
            ) : null}
            <h1 className="mt-2.5 font-display text-4xl sm:text-5xl lg:text-[52px] font-bold text-[#203F39] tracking-tight leading-[1.12] break-words">
              {title}
            </h1>
            {lede ? (
              <p className="mt-4 max-w-3xl mx-auto text-base sm:text-lg text-[#495754] leading-relaxed">{lede}</p>
            ) : null}
          </Reveal>
        </header>

        {children ? (
          <div className={`relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 ${flushTop ? "" : "pt-16 lg:pt-20"} ${padBottom ? "pb-16 lg:pb-20" : ""}`}>{children}</div>
        ) : (
          <div className="pb-16" />
        )}
        {after}
      </main>

      <AnimatedFishingRopeDivider />
      <SiteFooter />

      <div className="sm:hidden fixed bottom-0 inset-x-0 z-40 bg-[#F6F1E7]/95 backdrop-blur-md border-t border-[#849481]/35 px-3 pt-2.5 pb-[max(0.625rem,env(safe-area-inset-bottom))] flex items-center gap-2.5 shadow-[0_-8px_24px_rgba(21,43,39,0.16)]">
        <a
          href={SITE_INFO.phoneHref}
          className="flex-1 inline-flex items-center justify-center gap-2 min-h-11 rounded-lg bg-[#203F39] text-[#F6F1E7] text-xs font-bold uppercase tracking-wider"
        >
          <Phone className="w-4 h-4 text-[#E5A780]" />
          Call Now
        </a>
        <Link
          href="/contact"
          className="flex-1 inline-flex items-center justify-center gap-2 min-h-11 rounded-lg bg-[#BF754C] text-white text-xs font-bold uppercase tracking-wider"
        >
          <CalendarCheck className="w-4 h-4" />
          Book Charter
        </Link>
      </div>
    </div>
  );
}
