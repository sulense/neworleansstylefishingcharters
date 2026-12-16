"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import { CaretLeft, CaretRight, X } from "@phosphor-icons/react/dist/ssr";
import { legacyImageSrc } from "@/lib/legacyImage";

type Photo = { file?: string; alt?: string };

const STAGE_PATTERNS = [/exterior/i, /living room and dining/i, /kitchen/i, /^bedroom/i, /patio/i];

function stagePhotos(photos: Photo[]) {
  const used = new Set<string>();
  const stage: Photo[] = [];
  for (const pattern of STAGE_PATTERNS) {
    const found = photos.find((photo) => photo.file && !used.has(photo.file) && pattern.test(photo.alt || ""));
    if (!found?.file) continue;
    used.add(found.file);
    stage.push(found);
  }
  for (const photo of photos) {
    if (stage.length >= 5 || !photo.file || used.has(photo.file)) continue;
    used.add(photo.file);
    stage.push(photo);
  }
  return stage;
}

export default function LodgingStay({
  images,
  amenities,
  icons,
  houseLine,
  masterTitle,
  masterBeds,
  secondTitle,
  secondBeds,
  rate,
  cleaning,
}: {
  images: Photo[];
  amenities: string[];
  icons: string[];
  houseLine: string;
  masterTitle: string;
  masterBeds: string[];
  secondTitle: string;
  secondBeds: string[];
  rate: string;
  cleaning: string;
}) {
  const photos = images.filter((image) => image.file);
  const stage = stagePhotos(photos);
  const [index, setIndex] = useState<number | null>(null);
  const open = index !== null;
  const current = open ? photos[index] : null;

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIndex(null);
      if (event.key === "ArrowRight") setIndex((value) => (value === null ? value : (value + 1) % photos.length));
      if (event.key === "ArrowLeft") setIndex((value) => (value === null ? value : (value - 1 + photos.length) % photos.length));
    };
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      document.removeEventListener("keydown", onKey);
    };
  }, [open, photos.length]);

  const openAt = (file?: string) => {
    const next = photos.findIndex((photo) => photo.file === file);
    if (next >= 0) setIndex(next);
  };

  const step = (direction: number) => {
    setIndex((value) => (value === null ? value : (value + direction + photos.length) % photos.length));
  };

  const rateDetail = rate.replace(/^\$200 a night\s*/i, "");

  return (
    <>
      <div className="grid grid-cols-2 gap-2 sm:gap-3 md:grid-cols-4 md:grid-rows-2 md:h-[28rem]">
        {stage.map((photo, photoIndex) => (
          <button
            key={photo.file}
            type="button"
            onClick={() => openAt(photo.file)}
            className={`group relative h-full min-h-11 cursor-zoom-in overflow-hidden bg-[#152B27] ${
              photoIndex === 0
                ? "col-span-2 aspect-[4/3] rounded-2xl md:row-span-2 md:aspect-auto md:rounded-l-2xl md:rounded-r-none"
                : "aspect-[4/3] rounded-xl md:aspect-auto md:rounded-none"
            } ${photoIndex === 2 ? "md:rounded-tr-2xl" : ""} ${photoIndex === 4 ? "md:rounded-br-2xl" : ""}`}
            aria-label={photo.alt ? `View full photo: ${photo.alt}` : "View full photo"}
          >
            <img src={legacyImageSrc(photo.file || "")} alt={photo.alt || ""} className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105" />
          </button>
        ))}
      </div>

      <div className="mt-10 grid grid-cols-1 items-stretch gap-6 lg:mt-14 lg:grid-cols-2 lg:gap-8">
        <section className="h-full rounded-2xl border border-[#849481]/40 bg-[#FDFBF7] p-6 sm:p-8">
          <h2 className="font-display text-2xl font-bold text-[#203F39]">Amenities</h2>
          <ul className="mt-5 space-y-3">
            {amenities.map((item, itemIndex) => (
              <li key={item} className="flex items-center gap-3 text-[15px] text-[#26302E] leading-snug">
                {icons[itemIndex] ? (
                  <img src={icons[itemIndex]} alt="" aria-hidden="true" width={32} height={32} className="h-8 w-8 shrink-0 rounded-full ring-1 ring-[#E5A780]/50" />
                ) : (
                  <span className="h-1.5 w-1.5 shrink-0 rotate-45 bg-[#BF754C]" />
                )}
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="flex h-full flex-col overflow-hidden rounded-2xl border border-[#152B27]/20 shadow-[0_22px_44px_-24px_rgba(21,43,39,0.45)]">
          <div className="bg-[#152B27] px-6 py-5 text-center">
            <p className="font-display text-2xl font-bold text-[#F6F1E7]">{houseLine}</p>
          </div>
          <div className="grid flex-1 grid-cols-1 bg-[#FDFBF7] sm:grid-cols-2">
            <Bedroom title={masterTitle} beds={masterBeds} divided />
            <Bedroom title={secondTitle} beds={secondBeds} />
          </div>
        </section>
      </div>

      <section className="mx-auto mt-10 max-w-md rounded-2xl border border-[#849481]/45 bg-[#FDFBF7] p-6 text-center shadow-[0_22px_44px_-24px_rgba(21,43,39,0.4)] sm:p-8 lg:mt-14">
        <p className="leading-none">
          <span className="font-display text-5xl font-bold tracking-tight text-[#203F39]">$200</span>
          <span className="ml-1 text-base text-[#455350]">a night</span>
        </p>
        <p className="mt-3 text-sm italic leading-relaxed text-[#455350]">{rateDetail}</p>
        <p className="mt-2 text-sm italic leading-relaxed text-[#455350]">{cleaning}</p>
        <Link href="/contact" className="btn-copper mt-6 inline-flex min-h-11 w-full items-center justify-center rounded-xl px-7 py-3.5 text-sm font-extrabold uppercase tracking-wider text-white sm:w-auto">
          Book Your Charter
        </Link>
      </section>

      <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:mt-16 lg:grid-cols-3 lg:gap-6">
        {photos.map((photo) => (
          <button
            key={photo.file}
            type="button"
            onClick={() => openAt(photo.file)}
            className="group relative aspect-[16/10] min-h-11 cursor-zoom-in overflow-hidden rounded-2xl border border-[#849481]/50 bg-[#152B27] shadow-[0_22px_46px_-22px_rgba(21,43,39,0.28)] transition-all duration-300 hover:-translate-y-1 hover:border-[#BF754C]"
            aria-label={photo.alt ? `View full photo: ${photo.alt}` : "View full photo"}
          >
            <img src={legacyImageSrc(photo.file || "")} alt={photo.alt || ""} className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105" />
          </button>
        ))}
      </div>

      {typeof document !== "undefined"
        ? createPortal(
            <AnimatePresence>
              {current ? (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="fixed inset-0 z-[70] flex items-center justify-center bg-[#101F1C]/92 p-3 backdrop-blur-md sm:p-6"
                  role="dialog"
                  aria-modal="true"
                  aria-label={current.alt || "Photo"}
                  onClick={() => setIndex(null)}
                >
                  <button
                    type="button"
                    onClick={(event) => {
                      event.stopPropagation();
                      step(-1);
                    }}
                    aria-label="Previous photo"
                    className="absolute left-3 z-10 flex h-11 w-11 cursor-pointer items-center justify-center rounded-full bg-black/60 text-white backdrop-blur-sm transition-colors hover:bg-[#BF754C] sm:left-6"
                  >
                    <CaretLeft className="h-6 w-6" />
                  </button>
                  <button
                    type="button"
                    onClick={(event) => {
                      event.stopPropagation();
                      step(1);
                    }}
                    aria-label="Next photo"
                    className="absolute right-3 z-10 flex h-11 w-11 cursor-pointer items-center justify-center rounded-full bg-black/60 text-white backdrop-blur-sm transition-colors hover:bg-[#BF754C] sm:right-6"
                  >
                    <CaretRight className="h-6 w-6" />
                  </button>
                  <motion.div
                    key={current.file}
                    initial={{ scale: 0.94, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0.95, opacity: 0 }}
                    transition={{ type: "spring", stiffness: 280, damping: 26 }}
                    onClick={(event) => event.stopPropagation()}
                    className="relative w-fit max-h-[88vh] max-w-[calc(100vw-8rem)] overflow-hidden rounded-2xl border-2 border-[#F6F1E7]/35 shadow-2xl sm:max-w-[82vw]"
                  >
                    <button
                      type="button"
                      onClick={() => setIndex(null)}
                      aria-label="Close gallery photo"
                      className="absolute top-3 right-3 z-10 flex h-11 w-11 cursor-pointer items-center justify-center rounded-full bg-black/60 text-white backdrop-blur-sm transition-colors hover:bg-[#BF754C]"
                    >
                      <X className="h-5 w-5" />
                    </button>
                    <img src={legacyImageSrc(current.file || "")} alt={current.alt || ""} className="block h-auto w-auto max-h-[78vh] max-w-[calc(100vw-8rem)] object-contain sm:max-h-[88vh] sm:max-w-[82vw]" />
                    <p className="break-words bg-[#101F1C]/80 px-3 py-2 text-center text-xs leading-snug text-[#F6F1E7]">
                      {(index ?? 0) + 1} / {photos.length}
                      {current.alt ? ` · ${current.alt}` : ""}
                    </p>
                  </motion.div>
                </motion.div>
              ) : null}
            </AnimatePresence>,
            document.body,
          )
        : null}
    </>
  );
}

function Bedroom({ title, beds, divided }: { title: string; beds: string[]; divided?: boolean }) {
  return (
    <article className={`h-full px-5 py-6 ${divided ? "border-b border-[#849481]/35 sm:border-b-0 sm:border-r" : ""}`}>
      <p className="text-center font-display text-xl font-bold text-[#203F39]">{title}</p>
      <div className="mx-auto mt-3 h-[2px] w-10 rounded-full bg-[#BF754C]" />
      <ul className="mt-4 space-y-2">
        {beds.map((bed) => (
          <li key={bed} className="flex items-start gap-2.5 text-sm leading-relaxed text-[#455350]">
            <span className="mt-[0.45rem] h-1.5 w-1.5 shrink-0 rotate-45 bg-[#BF754C]" />
            <span>{bed}</span>
          </li>
        ))}
      </ul>
    </article>
  );
}
