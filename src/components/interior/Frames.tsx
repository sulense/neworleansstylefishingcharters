import type { ReactNode } from "react";
import {
  BayouStampWatermark,
  CoastalWaveDivider,
  CompassRoseWatermark,
  MarshHorizonSilhouette,
  NauticalChartOverlay,
} from "@/components/CoastalDecorations";
import PhotoView from "@/components/interior/PhotoView";
import Reveal from "@/components/interior/Reveal";
import { legacyImageSrc } from "@/lib/legacyImage";

export function Band({
  tone = "cream",
  children,
  className = "",
  wave = true,
  seam = true,
}: {
  tone?: "cream" | "green" | "sage";
  children: ReactNode;
  className?: string;
  wave?: boolean;
  seam?: boolean;
}) {
  const dark = tone === "green";
  const background =
    tone === "green" ? "bg-bayou-green" : tone === "sage" ? "bg-marsh-sage" : "bg-transparent";
  return (
    <section className={`relative left-1/2 w-screen max-w-[100vw] -translate-x-1/2 overflow-x-clip ${background} ${className}`}>
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <NauticalChartOverlay dark={dark} />
        <CompassRoseWatermark
          color={dark ? "#D6E0D4" : "#203F39"}
          className={`hidden md:block absolute w-[420px] h-[420px] ${
            dark ? "-top-24 -right-24 opacity-[0.075]" : "top-10 -right-24 opacity-[0.06]"
          }`}
        />
        <BayouStampWatermark
          className={`animate-float-stamp hidden lg:block absolute w-44 h-44 ${
            dark ? "top-24 left-12 text-[#E5A780] opacity-[0.09]" : "bottom-16 right-10 text-[#203F39] opacity-[0.07]"
          }`}
        />
        {tone === "sage" ? (
          <MarshHorizonSilhouette color="#203F39" className="absolute bottom-6 inset-x-0 h-28 opacity-45" />
        ) : null}
      </div>

      {tone === "green" && seam ? (
        <>
          <MarshHorizonSilhouette
            color="#203F39"
            className="pointer-events-none absolute bottom-full mb-6 inset-x-0 h-28 opacity-55"
          />
          <CoastalWaveDivider
            fillColor="#203F39"
            midColor="#3B5D54"
            backColor="#849481"
            crestColor="#E5A780"
            className="absolute bottom-full inset-x-0 z-20"
          />
          <img
            src="/images/art/marsh-cattails.png"
            alt=""
            aria-hidden="true"
            className="animate-marsh-sway hidden 2xl:block pointer-events-none select-none absolute bottom-full mb-2 -left-8 w-40 opacity-65"
          />
          <div className="hidden 2xl:block pointer-events-none absolute bottom-full mb-2 -right-8 w-40 -scale-x-100">
            <img
              src="/images/art/marsh-cattails.png"
              alt=""
              aria-hidden="true"
              className="animate-marsh-sway-delayed w-full select-none opacity-65"
            />
          </div>
        </>
      ) : null}

      {tone === "green" ? (
        <img
          src="/images/art/fishing-hook-rope.png"
          alt=""
          aria-hidden="true"
          className="animate-anchor-swing hidden xl:block pointer-events-none select-none absolute -top-[28px] left-5 2xl:left-10 w-24 2xl:w-28 opacity-90 drop-shadow-[0_14px_20px_rgba(0,0,0,0.55)] z-30"
        />
      ) : null}

      {tone === "sage" ? (
        <>
          <img
            src="/images/art/marsh-cattails.png"
            alt=""
            aria-hidden="true"
            className="animate-marsh-sway hidden 2xl:block pointer-events-none select-none absolute bottom-2 -left-8 w-40 opacity-55"
          />
          <div className="hidden 2xl:block pointer-events-none absolute bottom-2 -right-8 w-40 -scale-x-100">
            <img
              src="/images/art/marsh-cattails.png"
              alt=""
              aria-hidden="true"
              className="animate-marsh-sway-delayed w-full select-none opacity-55"
            />
          </div>
        </>
      ) : null}

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 lg:pt-20 pb-24 lg:pb-28 relative z-10">{children}</div>
      {wave ? (
        <CoastalWaveDivider
          fillColor="#F6F1E7"
          midColor={dark ? "#E8EEE6" : "#ECE5D6"}
          backColor="#849481"
          crestColor={dark ? "#E5A780" : "#BF754C"}
          className="absolute -bottom-px inset-x-0 z-20"
        />
      ) : null}
    </section>
  );
}

export function SectionHeading({
  title,
  light = false,
}: {
  title: string;
  light?: boolean;
}) {
  return (
    <Reveal className="text-center max-w-3xl mx-auto">
      <h2
        className={`font-display text-3xl sm:text-4xl lg:text-[42px] font-bold tracking-tight leading-[1.15] ${
          light ? "text-[#F6F1E7]" : "text-[#203F39]"
        }`}
      >
        {title}
      </h2>
    </Reveal>
  );
}

export function FramedPhoto({
  file = "",
  src,
  alt = "",
  contain = false,
  aspect = "aspect-[16/10]",
  delay = 0,
  compact = false,
  position = "object-center",
}: {
  file?: string;
  src?: string;
  alt?: string;
  contain?: boolean;
  aspect?: string;
  delay?: number;
  compact?: boolean;
  position?: string;
}) {
  return (
    <Reveal className="h-full" y={18} duration={0.45} margin="-40px" delay={delay}>
      <div className={`group h-full overflow-hidden rounded-2xl border border-[#849481]/50 bg-[#FDFBF7] shadow-[0_22px_46px_-22px_rgba(21,43,39,0.28),0_4px_12px_-4px_rgba(21,43,39,0.08)] transition-all duration-300 hover:-translate-y-1 hover:border-[#BF754C] hover:shadow-[0_30px_58px_-18px_rgba(21,43,39,0.36)] ${compact ? "p-1 sm:p-2.5" : "p-2.5"}`}>
        <div className={`relative ${aspect} rounded-xl overflow-hidden ${contain ? "bg-[#F4EFE6]" : "bg-[#152B27]"}`}>
          <PhotoView
            src={src || legacyImageSrc(file)}
            alt={alt}
            className={`w-full h-full ${contain ? "object-contain" : `object-cover ${position} transition-transform duration-700 ease-out group-hover:scale-105`}`}
          />
        </div>
      </div>
    </Reveal>
  );
}

export function PhotoGrid({
  images,
  aspect = "aspect-[16/10]",
  captions = true,
}: {
  images: { file?: string; alt?: string }[];
  aspect?: string;
  captions?: boolean;
}) {
  const ready = images.filter((image) => image.file);
  if (!ready.length) return null;

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 items-stretch">
      {ready.map((image, index) => (
        <Reveal
          key={image.file}
          className="h-full"
          y={18}
          duration={0.45}
          margin="-40px"
          delay={(index % 3) * 0.08 + Math.floor(index / 3) * 0.05}
        >
        <figure
          className="group h-full flex flex-col rounded-2xl overflow-hidden bg-[#FDFBF7] border border-[#849481]/50 hover:border-[#BF754C] shadow-[0_22px_46px_-22px_rgba(21,43,39,0.28),0_4px_12px_-4px_rgba(21,43,39,0.08)] hover:shadow-[0_30px_58px_-18px_rgba(21,43,39,0.36)] transition-all duration-300 hover:-translate-y-1"
        >
          <div className={captions ? "p-2.5 pb-0" : "p-2.5"}>
            <div className={`${aspect} rounded-xl overflow-hidden bg-[#152B27]`}>
              <PhotoView
                src={legacyImageSrc(image.file || "")}
                alt={image.alt || ""}
                className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
              />
            </div>
          </div>
          {captions && image.alt ? (
            <figcaption className="px-5 py-4 text-center text-sm text-[#455350] leading-snug whitespace-pre-line">
              {image.alt}
            </figcaption>
          ) : null}
        </figure>
        </Reveal>
      ))}
    </div>
  );
}

function BedList({ lines }: { lines: string[] }) {
  return (
    <ul className="mt-4 space-y-2.5">
      {lines.map((line) => (
        <li key={line} className="flex items-start gap-3 text-[#455350] leading-relaxed">
          <span className="mt-[0.55rem] w-1.5 h-1.5 rotate-45 bg-[#BF754C] shrink-0" />
          <span>{line}</span>
        </li>
      ))}
    </ul>
  );
}

function BedroomColumn({ title, beds, divided }: { title: string; beds: string[]; divided?: boolean }) {
  return (
    <article className={`px-6 py-7 sm:px-8 sm:py-8 ${divided ? "border-b md:border-b-0 md:border-r border-[#849481]/35" : ""}`}>
      <p className="font-display text-2xl font-bold text-[#203F39] text-center">{title}</p>
      <div className="mx-auto mt-3 h-[2px] w-10 rounded-full bg-[#BF754C]" />
      <div className="max-w-xs mx-auto">
        <BedList lines={beds} />
      </div>
    </article>
  );
}

export function GuestHousePanel({
  houseLine,
  masterTitle,
  masterBeds,
  secondTitle,
  secondBeds,
  rateLabel,
  rates = [],
}: {
  houseLine: string;
  masterTitle: string;
  masterBeds: string[];
  secondTitle: string;
  secondBeds: string[];
  rateLabel?: string;
  rates?: string[];
}) {
  const [nightly, ...fees] = rates;
  return (
    <Reveal>
    <div className="max-w-5xl mx-auto overflow-hidden rounded-2xl border border-[#152B27]/20 shadow-[0_22px_44px_-24px_rgba(21,43,39,0.5)]">
      <div className="bg-[#152B27] px-6 py-5 sm:py-6 text-center">
        <p className="font-display text-2xl sm:text-[32px] font-bold text-[#F6F1E7] leading-snug">{houseLine}</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 bg-[#FDFBF7]">
        <BedroomColumn title={masterTitle} beds={masterBeds} divided />
        <BedroomColumn title={secondTitle} beds={secondBeds} />
      </div>
      {nightly || fees.length ? (
        <div className="bg-[#F4EFE4] border-t border-[#849481]/35 px-6 py-6 sm:px-10 text-center">
          {rateLabel ? (
            <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#BF754C]">{rateLabel}</p>
          ) : null}
          {nightly ? (
            <p className={`${rateLabel ? "mt-2 " : ""}mx-auto max-w-3xl text-balance font-display text-xl sm:text-2xl font-bold text-[#203F39] leading-snug`}>
              {nightly}
            </p>
          ) : null}
          {fees.map((fee) => (
            <p key={fee} className="mt-2 text-sm sm:text-[15px] text-[#455350] leading-relaxed">
              {fee}
            </p>
          ))}
        </div>
      ) : null}
    </div>
    </Reveal>
  );
}

export const LODGING_ICONS = [
  "/images/art/lodging/tv.jpg",
  "/images/art/lodging/sleeps.jpg",
  "/images/art/lodging/wifi.jpg",
  "/images/art/lodging/laundry.jpg",
  "/images/art/lodging/kitchen.jpg",
];

export function ChipRow({ items, icons }: { items: string[]; icons?: string[] }) {
  return (
    <ul className="mt-8 lg:mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 lg:gap-5">
      {items.map((item, index) => (
        <Reveal
          key={item}
          as="li"
          y={16}
          duration={0.5}
          margin="-40px"
          delay={index * 0.08}
          className="h-full"
        >
          <div className="group h-full min-h-[5.25rem] rounded-2xl bg-[#FDFBF7] border border-[#849481]/45 hover:border-[#BF754C] px-4 py-5 text-sm text-[#203F39] leading-snug flex flex-col items-center justify-center text-center shadow-[0_18px_36px_-24px_rgba(21,43,39,0.35)] transition-all duration-300 hover:-translate-y-1">
          {icons?.[index] ? (
            <img
              src={icons[index]}
              alt=""
              aria-hidden="true"
              width={80}
              height={80}
              className="w-20 h-20 mb-3 rounded-full shadow-[0_14px_28px_-12px_rgba(0,0,0,0.45)] ring-1 ring-[#E5A780]/40 group-hover:ring-[#BF754C] transition-all duration-300 group-hover:scale-105 group-hover:-rotate-3"
            />
          ) : null}
          {icons?.[index] ? <span className="mb-3 h-[2px] w-8 rounded-full bg-[#BF754C] group-hover:w-16 transition-all duration-300" /> : null}
          <span>{item}</span>
          </div>
        </Reveal>
      ))}
    </ul>
  );
}

export function LinkedCopy({ text, className = "" }: { text: string; className?: string }) {
  const parts = text.split(/(www\.[^\s]+)/g);
  return (
    <p className={`whitespace-pre-line ${className}`}>
      {parts.map((part, index) =>
        part.startsWith("www.") ? (
          <a
            key={`${part}-${index}`}
            href={`https://${part.replace(/[.,)]$/, "")}`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#A55E38] underline decoration-[#BF754C]/50 underline-offset-2 hover:text-[#BF754C]"
          >
            {part}
          </a>
        ) : (
          <span key={`${part}-${index}`}>{part}</span>
        ),
      )}
    </p>
  );
}
