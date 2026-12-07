"use client";

import { motion, useReducedMotion } from "framer-motion";
import PhotoView from "@/components/interior/PhotoView";
import { LinkedCopy } from "@/components/interior/Frames";
import {
  CardFishingLineClip,
  FishingLineArc,
  FishingLineEndTackle,
  FishingLineSwivelKnot,
  MobileVerticalLineLink,
} from "@/components/ExperienceRopeRig";
import { legacyImageSrc } from "@/lib/legacyImage";

export type HangingAmenity = {
  title: string;
  subtitle?: string;
  body: string;
  extra?: string;
  file: string;
  contain?: boolean;
};

export default function HangingAmenityRow({ cards }: { cards: HangingAmenity[] }) {
  const prefersReduced = useReducedMotion();

  return (
    <motion.div
      initial={prefersReduced ? false : { opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="mt-12 lg:mt-16 grid grid-cols-1 gap-0 md:grid-cols-3 md:gap-6 lg:gap-8 items-stretch"
    >
      {cards.map((card, idx) => (
        <div key={card.title} className="relative flex flex-col md:pt-11">
          <div aria-hidden="true" className="hidden md:block pointer-events-none select-none">
            {idx === 0 ? (
              <>
                <div className="absolute top-0 left-[10%] right-1/2 h-11 z-10">
                  <FishingLineArc viewBoxWidth={180} x0={0} y0={23} cx={90} cy={24} x1={180} y1={14} />
                </div>
                <div className="absolute top-[15px] left-[10%] -translate-x-[20px] z-20">
                  <FishingLineEndTackle side="left" />
                </div>
              </>
            ) : null}

            {idx < cards.length - 1 ? (
              <div className="absolute top-0 left-1/2 w-[calc(100%+1.5rem)] lg:w-[calc(100%+2rem)] h-11 z-10">
                <FishingLineArc viewBoxWidth={360} x0={0} y0={14} cx={180} cy={32} x1={360} y1={14} />
              </div>
            ) : null}

            {idx === cards.length - 1 ? (
              <>
                <div className="absolute top-0 left-1/2 right-[10%] h-11 z-10">
                  <FishingLineArc viewBoxWidth={180} x0={0} y0={14} cx={90} cy={24} x1={180} y1={23} />
                </div>
                <div className="absolute top-[15px] right-[10%] translate-x-[20px] z-20">
                  <FishingLineEndTackle side="right" />
                </div>
              </>
            ) : null}

            <div className="absolute top-[3px] left-1/2 -translate-x-1/2 z-30">
              <FishingLineSwivelKnot />
            </div>
          </div>

          <motion.article
            style={{ transformOrigin: "50% -25.5px" }}
            whileHover={prefersReduced ? undefined : { rotate: idx === 1 ? 1.15 : -1.15 }}
            transition={{ type: "spring", stiffness: 210, damping: 13, mass: 0.85 }}
            className="group relative z-20 flex-1 flex flex-col will-change-transform"
          >
            <div className="hidden md:block pointer-events-none select-none absolute -top-[30px] left-1/2 -translate-x-1/2 z-20">
              <CardFishingLineClip />
            </div>

            <div className="relative z-10 flex-1 flex flex-col rounded-2xl overflow-hidden bg-[#FDFBF7] border border-[#849481]/50 group-hover:border-[#BF754C]/85 shadow-[0_22px_46px_-22px_rgba(21,43,39,0.3),0_4px_12px_-4px_rgba(21,43,39,0.08)] group-hover:shadow-[0_30px_58px_-18px_rgba(21,43,39,0.4),0_8px_20px_-6px_rgba(191,117,76,0.18)] transition-all duration-300 ease-out">
              <div className="p-2.5 md:pt-4 pb-0">
                <div className={`relative aspect-[16/10] rounded-xl overflow-hidden ${card.contain ? "bg-[#F4EFE6]" : "bg-[#152B27]"}`}>
                  <PhotoView
                    src={legacyImageSrc(card.file)}
                    alt={card.title}
                    className={`w-full h-full ${card.contain ? "object-contain" : "object-cover"} object-center transition-transform duration-700 ease-out group-hover:scale-[1.045]`}
                  />
                </div>
              </div>
              <div className="px-6 sm:px-7 pt-6 pb-7 flex-1 flex flex-col text-center">
                <h2 className="font-display text-2xl font-bold text-[#203F39] group-hover:text-[#BF754C] transition-colors">{card.title}</h2>
                <div className="mx-auto mt-3 h-[2px] w-10 rounded-full bg-[#BF754C]/65 group-hover:w-16 group-hover:bg-[#BF754C] transition-all duration-300" />
                {card.subtitle ? <h3 className="mt-4 font-display text-lg font-bold text-[#203F39]">{card.subtitle}</h3> : null}
                <p className="mt-3.5 text-sm sm:text-[15px] text-[#455350] leading-[1.7]">{card.body}</p>
                {card.extra ? (
                  <div className="mt-4 rounded-xl bg-[#F6F1E7] px-4 py-3.5 text-center">
                    <LinkedCopy text={card.extra} className="text-sm text-[#203F39] leading-relaxed" />
                  </div>
                ) : null}
              </div>
              <div className="h-1 w-full bg-gradient-to-r from-[#203F39] via-[#BF754C] to-[#849481] opacity-75 group-hover:opacity-100 transition-opacity" />
            </div>
          </motion.article>

          {idx < cards.length - 1 ? <MobileVerticalLineLink /> : null}
        </div>
      ))}
    </motion.div>
  );
}
