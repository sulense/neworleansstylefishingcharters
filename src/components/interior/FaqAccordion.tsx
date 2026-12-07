"use client";

import { useState } from "react";
import Link from "next/link";
import { CaretDown as ChevronDown } from "@phosphor-icons/react/dist/ssr";
import Reveal from "@/components/interior/Reveal";

export type FaqPair = { q: string; a: string };

function AnswerText({ text }: { text: string }) {
  const parts = text.split(/(lodging page)/g);
  return (
    <>
      {parts.map((part, index) =>
        part === "lodging page" ? (
          <Link
            key={index}
            href="/lodging"
            className="text-[#203F39] underline decoration-[#BF754C] underline-offset-4 hover:text-[#BF754C]"
          >
            {part}
          </Link>
        ) : (
          <span key={index}>{part}</span>
        ),
      )}
    </>
  );
}

export default function FaqAccordion({ items, startOpen = false }: { items: FaqPair[]; startOpen?: boolean }) {
  const [open, setOpen] = useState(startOpen ? 0 : -1);
  const mid = Math.ceil(items.length / 2);
  const columns = [items.slice(0, mid), items.slice(mid)];

  return (
    <Reveal y={16} duration={0.5} margin="-40px" className="grid grid-cols-1 lg:grid-cols-2 gap-4 items-start max-w-6xl mx-auto">
      {columns.map((column, columnIndex) => (
        <div key={columnIndex} className="flex flex-col gap-4">
          {column.map((item, index) => {
            const itemIndex = columnIndex === 0 ? index : index + mid;
            const isOpen = open === itemIndex;
            const panelId = `faq-${itemIndex}-${item.q.slice(0, 24).replace(/\s+/g, "-")}`;
            return (
              <div
                key={item.q}
                className={`relative rounded-xl overflow-hidden transition-all duration-300 border-2 bg-white ${
                  isOpen
                    ? "border-[#BF754C] shadow-[0_18px_36px_-18px_rgba(32,63,57,0.22)]"
                    : "bg-white/95 hover:bg-white border-[#849481]/50 hover:border-[#849481] shadow-sm"
                }`}
              >
                <span
                  aria-hidden="true"
                  className={`absolute left-0 top-0 bottom-0 w-1 bg-[#BF754C] transition-opacity duration-300 ${
                    isOpen ? "opacity-100" : "opacity-0"
                  }`}
                />
                <button
                  type="button"
                  onClick={() => setOpen(isOpen ? -1 : itemIndex)}
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  className="w-full px-5 sm:px-6 py-4 flex items-center justify-between gap-4 text-left cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#BF754C]"
                >
                  <span className="font-display font-bold text-[15px] sm:text-base leading-snug text-[#203F39]">
                    {item.q}
                  </span>
                  <span
                    className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-all duration-300 ${
                      isOpen ? "bg-[#BF754C] text-white rotate-180" : "bg-[#F6F1E7] text-[#203F39]"
                    }`}
                  >
                    <ChevronDown className="w-4 h-4 stroke-[2.5]" />
                  </span>
                </button>
                <div
                  id={panelId}
                  role="region"
                  inert={!isOpen}
                  aria-hidden={!isOpen}
                  className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out ${
                    isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    <div className="px-5 sm:px-6 pb-5 pt-3.5 text-sm sm:text-[15px] text-[#455350] leading-relaxed border-t border-[#849481]/20">
                      <AnswerText text={item.a} />
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      ))}
    </Reveal>
  );
}
