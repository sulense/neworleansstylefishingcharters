"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowsOut as Maximize2, X } from "@phosphor-icons/react/dist/ssr";

export default function PhotoView({
  src,
  alt = "",
  className = "",
}: {
  src: string;
  alt?: string;
  className?: string;
}) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="group/photo relative block h-full w-full cursor-zoom-in"
        aria-label={alt ? `View full photo: ${alt}` : "View full photo"}
      >
        <img src={src} alt={alt} className={className} />
        <span className="pointer-events-none absolute top-3 right-3 flex h-8 w-8 items-center justify-center rounded-full border border-[#F6F1E7]/30 bg-[#203F39]/85 text-[#F6F1E7] opacity-0 scale-90 backdrop-blur-md transition-all duration-300 group-hover:scale-100 group-hover:opacity-100 group-hover/photo:scale-100 group-hover/photo:opacity-100">
          <Maximize2 className="h-3.5 w-3.5" />
        </span>
      </button>
      {typeof document !== "undefined"
        ? createPortal(
            <AnimatePresence>
              {open ? (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onClick={() => setOpen(false)}
                  className="fixed inset-0 z-[70] flex items-center justify-center bg-[#101F1C]/92 p-3 backdrop-blur-md sm:p-6"
                  role="dialog"
                  aria-modal="true"
                  aria-label={alt || "Photo"}
                >
                  <motion.div
                    initial={{ scale: 0.94, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0.95, opacity: 0 }}
                    transition={{ type: "spring", stiffness: 280, damping: 26 }}
                    onClick={(event) => event.stopPropagation()}
                    className="relative w-fit max-h-[88vh] max-w-[94vw] overflow-hidden rounded-2xl border-2 border-[#F6F1E7]/35 shadow-2xl"
                  >
                    <button
                      type="button"
                      onClick={() => setOpen(false)}
                      aria-label="Close gallery photo"
                      className="absolute top-3 right-3 z-10 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-black/60 text-white backdrop-blur-sm transition-colors hover:bg-[#BF754C]"
                    >
                      <X className="h-5 w-5" />
                    </button>
                    <img
                      src={src}
                      alt={alt}
                      className="block h-auto w-auto max-h-[88vh] max-w-[94vw] object-contain"
                    />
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
