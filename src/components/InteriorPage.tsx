import type { ReactNode } from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import { NAV_ITEMS, SITE_INFO } from "@/data/charterData";

interface InteriorPageProps {
  eyebrow: string;
  title: string;
  lede?: string;
  children: ReactNode;
}

export default function InteriorPage({ eyebrow, title, lede, children }: InteriorPageProps) {
  return (
    <div className="min-h-screen flex flex-col bg-[#F6F1E7] text-[#26302E]">
      <Navbar />

      <main className="flex-1 px-4 sm:px-6 lg:px-8 pt-44 sm:pt-48 pb-20">
        <div className="max-w-5xl mx-auto">
          <span className="block text-xs uppercase tracking-[0.22em] font-bold text-[#BF754C]">
            {eyebrow}
          </span>
          <h1 className="mt-2 font-display text-4xl sm:text-5xl font-bold text-[#203F39] tracking-tight leading-[1.12]">
            {title}
          </h1>
          {lede && (
            <p className="mt-4 max-w-3xl text-[#455350] text-base sm:text-lg leading-relaxed">{lede}</p>
          )}
          <div className="mt-10">{children}</div>
        </div>
      </main>

      <footer className="bg-[#152B27] text-[#F6F1E7]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 flex flex-col gap-6">
          <div className="flex flex-wrap gap-x-5 gap-y-2 text-sm font-semibold">
            {NAV_ITEMS.map((item) => (
              <Link key={item.href} href={item.href} className="hover:text-[#E5A780] transition-colors">
                {item.label}
              </Link>
            ))}
          </div>
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 text-sm text-[#F6F1E7]/80">
            <a href={SITE_INFO.phoneHref} className="font-bold text-[#E6B18E] hover:text-white">
              {SITE_INFO.phone}
            </a>
            <p>© {new Date().getFullYear()} {SITE_INFO.name}. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
