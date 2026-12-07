"use client";

import { useState, useEffect, useMemo } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { MapPin, Phone, Envelope as Mail, PaperPlaneTilt as Send, CheckCircle as CheckCircle2, CalendarDots as CalendarDays, CaretLeft as ChevronLeft, CaretRight as ChevronRight, Minus, Plus, ShieldCheck, X } from "@phosphor-icons/react/dist/ssr";
import { SITE_INFO } from "@/data/charterData";
import { formatPhoneInput, PHONE_PATTERN, PHONE_TITLE } from "@/lib/phone";
import AnimatedFishingRopeDivider from "@/components/AnimatedFishingRopeDivider";
import SiteFooter from "@/components/SiteFooter";

interface BookingAndFooterProps {
  selectedTier?: string;
}

const ANGLER_TIERS = [
  { count: 2, label: "1–2 Anglers", rate: "$550" },
  { count: 3, label: "3 Anglers", rate: "$600" },
  { count: 4, label: "4 Anglers", rate: "$650" },
  { count: 5, label: "5+ Anglers", rate: "Multi-Boat" },
];

const WEEKDAYS = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];
const MONTH_NAMES = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

function tierToAnglerCount(tier: string): number {
  if (!tier) return 3;
  if (tier.includes("1–2") || tier.includes("1-2") || tier.includes("550")) return 2;
  if (tier.includes("5+")) return 5;
  if (tier.includes("4") || tier.includes("650")) return 4;
  return 3;
}

function getAnglerMeta(count: number) {
  if (count <= 2) {
    return {
      shortLabel: count === 1 ? "1 Angler" : "2 Anglers",
      rate: "$550",
      subNote: "All Inclusive – total cost, not per person",
    };
  }
  if (count === 3) {
    return {
      shortLabel: "3 Anglers",
      rate: "$600",
      subNote: "All Inclusive – total cost, not per person",
    };
  }
  if (count === 4) {
    return {
      shortLabel: "4 Anglers",
      rate: "$650",
      subNote: "All Inclusive – total cost, not per person",
    };
  }
  return {
    shortLabel: "5+ Anglers (Multi-Boat)",
    rate: "Custom",
    subNote: "Multiple private boats coordinated",
  };
}

function formatDateISO(year: number, month: number, day: number): string {
  const m = String(month + 1).padStart(2, "0");
  const d = String(day).padStart(2, "0");
  return `${year}-${m}-${d}`;
}

function dateObjToISO(date: Date): string {
  return formatDateISO(date.getFullYear(), date.getMonth(), date.getDate());
}

function formatDateReadable(iso: string): string {
  if (!iso) return "";
  const [y, m, d] = iso.split("-").map(Number);
  if (!y || !m || !d) return iso;
  const dateObj = new Date(y, m - 1, d);
  return dateObj.toLocaleDateString("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

export default function BookingAndFooter({ selectedTier }: BookingAndFooterProps) {
  const [anglerCount, setAnglerCount] = useState<number>(() =>
    tierToAnglerCount(selectedTier || "3 Anglers ($600)")
  );
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [preferredDate, setPreferredDate] = useState("");
  const [notes, setNotes] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [requestRef, setRequestRef] = useState("");

  // SSR-safe interactive calendar state (hydrated on client mount to prevent any timezone mismatch)
  const [today, setToday] = useState<Date | null>(null);
  const [viewYear, setViewYear] = useState<number>(2026);
  const [viewMonth, setViewMonth] = useState<number>(0);

  useEffect(() => {
    const now = new Date();
    now.setHours(0, 0, 0, 0);
    setToday(now);
    setViewYear(now.getFullYear());
    setViewMonth(now.getMonth());
  }, []);

  useEffect(() => {
    if (!selectedTier) return;
    setAnglerCount(tierToAnglerCount(selectedTier));
  }, [selectedTier]);

  const anglerMeta = getAnglerMeta(anglerCount);

  const quickDates = useMemo(() => {
    if (!today) return { weekendISO: "", nextWeekISO: "" };
    const dayOfWeek = today.getDay();
    const daysToSat = dayOfWeek === 6 ? 7 : 6 - dayOfWeek;
    const weekend = new Date(today);
    weekend.setDate(today.getDate() + daysToSat);

    const nextWeek = new Date(today);
    nextWeek.setDate(today.getDate() + 7);

    return {
      weekendISO: dateObjToISO(weekend),
      weekendDate: weekend,
      nextWeekISO: dateObjToISO(nextWeek),
      nextWeekDate: nextWeek,
    };
  }, [today]);

  const calendarCells = useMemo(() => {
    const firstDayOfMonth = new Date(viewYear, viewMonth, 1).getDay();
    const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();
    const cells: Array<{ day: number | null; iso: string; isPast: boolean; isToday: boolean }> = [];

    for (let i = 0; i < firstDayOfMonth; i++) {
      cells.push({ day: null, iso: "", isPast: true, isToday: false });
    }

    for (let day = 1; day <= daysInMonth; day++) {
      const cellDate = new Date(viewYear, viewMonth, day);
      cellDate.setHours(0, 0, 0, 0);
      const isPast = today ? cellDate.getTime() < today.getTime() : false;
      const isToday = today ? cellDate.getTime() === today.getTime() : false;
      cells.push({
        day,
        iso: formatDateISO(viewYear, viewMonth, day),
        isPast,
        isToday,
      });
    }
    return cells;
  }, [viewYear, viewMonth, today]);

  const canGoPrevMonth = useMemo(() => {
    if (!today) return false;
    return (
      viewYear > today.getFullYear() ||
      (viewYear === today.getFullYear() && viewMonth > today.getMonth())
    );
  }, [viewYear, viewMonth, today]);

  const handlePrevMonth = () => {
    if (!canGoPrevMonth) return;
    if (viewMonth === 0) {
      setViewMonth(11);
      setViewYear((y) => y - 1);
    } else {
      setViewMonth((m) => m - 1);
    }
  };

  const handleNextMonth = () => {
    if (viewMonth === 11) {
      setViewMonth(0);
      setViewYear((y) => y + 1);
    } else {
      setViewMonth((m) => m + 1);
    }
  };

  const selectQuickDate = (dateObj?: Date, iso?: string) => {
    if (!dateObj || !iso) return;
    setPreferredDate(iso);
    setViewYear(dateObj.getFullYear());
    setViewMonth(dateObj.getMonth());
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const randomCode = Math.floor(1000 + Math.random() * 9000);
    setRequestRef(`REQ-${randomCode}`);
    setSubmitted(true);
  };

  return (
    <>
      {/* SECTION 11: FINAL BOOKING CTA / CONTACT — DRAMATIC BAYOU PHOTO + BOOKING-APP SPLIT CARD */}
      <section
        id="booking"
        className="relative py-20 lg:py-28 scroll-mt-20 overflow-hidden bg-[#152B27]"
      >
        {/* Full-Width Dramatic South Louisiana Marshland Backdrop */}
        <div className="absolute inset-0">
          <img
            src="/images/art/hero-lafitte-open-marsh.jpg"
            alt="Open calm water and marshland under a big South Louisiana sky near Lafitte"
            loading="lazy"
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#132622]/78 via-[#19332E]/62 to-[#132622]/86" />
        </div>

        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          {/* Section Header strictly aligned to NOSFC - Brief */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.55 }}
            className="text-center max-w-2xl mx-auto mb-10 lg:mb-12"
          >
            <span className="block text-xs uppercase tracking-[0.22em] font-bold text-[#E5A780]">
              Book Your Fishing Charter
            </span>
            <h2 className="mt-2.5 font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-[#F6F1E7] tracking-tight leading-[1.12]">
              Ready to Fish the Bayou?
            </h2>
            <p className="mt-3.5 text-sm sm:text-base text-[#F6F1E7]/88 leading-relaxed">
              Let&apos;s get you on the water. Reach out to Captain Jason to plan your Louisiana
              fishing adventure.
            </p>
          </motion.div>

          {/* Booking-App Split Card: Interactive Visual Calendar Left + Short Availability Form Right */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6 }}
            className="rounded-3xl overflow-hidden bg-[#F6F1E7] border-2 border-[#E5A780]/55 shadow-[0_34px_75px_-20px_rgba(5,14,12,0.75)]"
          >
            {submitted ? (
              /* BOOKING-APP PENDING REQUEST TICKET */
              <motion.div
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.3 }}
                className="bg-white py-12 sm:py-14 px-6 sm:px-10"
              >
                <div className="max-w-xl mx-auto text-center">
                  <div className="w-16 h-16 rounded-2xl bg-[#203F39] text-[#E5A780] flex items-center justify-center mx-auto mb-5 shadow-md">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>

                  <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FAF6EE] border border-[#BF754C]/40 text-[11px] font-bold uppercase tracking-[0.14em] text-[#BF754C]">
                    Pending Captain Confirmation · {requestRef}
                  </span>

                  <h3 className="mt-3 font-display text-2xl sm:text-3xl font-bold text-[#203F39]">
                    We&apos;ve Got Your Charter Request
                  </h3>
                  <p className="mt-2.5 text-sm sm:text-base text-[#495754] leading-relaxed">
                    Thanks{name ? `, ${name}` : ""}! This is an availability inquiry—not an instant
                    reservation. Captain Jason will review the schedule and reach out personally to
                    confirm your trip.
                  </p>

                  {/* Request Summary Ticket */}
                  <div className="mt-6 rounded-2xl bg-[#FAF6EE] border border-[#849481]/40 p-4 sm:p-5 grid grid-cols-1 sm:grid-cols-3 gap-4 text-left">
                    <div>
                      <p className="text-[10px] font-bold uppercase tracking-wider text-[#6B7A74]">
                        Preferred Date
                      </p>
                      <p className="mt-0.5 text-sm font-bold text-[#203F39]">
                        {preferredDate ? formatDateReadable(preferredDate) : "Flexible Dates"}
                      </p>
                    </div>
                    <div>
                      <p className="text-[10px] font-bold uppercase tracking-wider text-[#6B7A74]">
                        Party Size
                      </p>
                      <p className="mt-0.5 text-sm font-bold text-[#203F39]">
                        {anglerMeta.shortLabel}
                      </p>
                    </div>
                    <div>
                      <p className="text-[10px] font-bold uppercase tracking-wider text-[#6B7A74]">
                        Est. Charter Rate
                      </p>
                      <p className="mt-0.5 text-sm font-bold text-[#203F39]">
                        {anglerMeta.rate}{" "}
                        <span className="text-xs font-medium text-[#5A6864]">($0 due today)</span>
                      </p>
                    </div>
                  </div>

                  <p className="mt-5 text-xs sm:text-sm text-[#495754]">
                    Prefer to talk? Call Captain Jason at{" "}
                    <a
                      href={SITE_INFO.phoneHref}
                      className="text-[#203F39] hover:text-[#BF754C] underline underline-offset-4 transition-colors"
                    >
                      {SITE_INFO.phone}
                    </a>
                    .
                  </p>

                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="mt-6 px-6 py-3.5 rounded-xl bg-[#203F39] hover:bg-[#BF754C] text-[#F6F1E7] text-sm sm:text-[15px] font-extrabold uppercase tracking-wider transition-colors cursor-pointer"
                  >
                    Request Another Date
                  </button>
                </div>
              </motion.div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="grid grid-cols-1 lg:grid-cols-12 items-stretch"
              >
                {/* LEFT PANE: INTERACTIVE VISUAL CALENDAR DATE PICKER */}
                <div className="lg:col-span-5 bg-white p-6 sm:p-8 border-b lg:border-b-0 lg:border-r border-[#849481]/25 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-2.5 pb-4 border-b border-[#849481]/20">
                      <span className="w-8 h-8 rounded-lg bg-[#203F39] text-[#E5A780] flex items-center justify-center shrink-0">
                        <CalendarDays className="w-4 h-4" />
                      </span>
                      <div>
                        <p className="text-[11px] font-bold uppercase tracking-wider text-[#BF754C]">
                          Step 1 of 2
                        </p>
                        <h3 className="font-display text-base sm:text-lg font-bold text-[#203F39] leading-tight">
                          Preferred Charter Date
                        </h3>
                      </div>
                    </div>

                    {/* Quick-Pick Date Shortcuts */}
                    <div className="mt-4 flex flex-wrap items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() =>
                          selectQuickDate(quickDates.weekendDate, quickDates.weekendISO)
                        }
                        className={`px-2.5 py-1.5 rounded-lg text-[11px] font-bold border transition-colors cursor-pointer ${
                          preferredDate && preferredDate === quickDates.weekendISO
                            ? "bg-[#203F39] text-[#F6F1E7] border-[#203F39]"
                            : "bg-[#FAF6EE] text-[#203F39] border-[#849481]/40 hover:border-[#BF754C]"
                        }`}
                      >
                        This Weekend
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          selectQuickDate(quickDates.nextWeekDate, quickDates.nextWeekISO)
                        }
                        className={`px-2.5 py-1.5 rounded-lg text-[11px] font-bold border transition-colors cursor-pointer ${
                          preferredDate && preferredDate === quickDates.nextWeekISO
                            ? "bg-[#203F39] text-[#F6F1E7] border-[#203F39]"
                            : "bg-[#FAF6EE] text-[#203F39] border-[#849481]/40 hover:border-[#BF754C]"
                        }`}
                      >
                        Next Week
                      </button>
                      <button
                        type="button"
                        onClick={() => setPreferredDate("")}
                        className={`px-2.5 py-1.5 rounded-lg text-[11px] font-bold border transition-colors cursor-pointer ${
                          !preferredDate
                            ? "bg-[#203F39] text-[#F6F1E7] border-[#203F39]"
                            : "bg-[#FAF6EE] text-[#203F39] border-[#849481]/40 hover:border-[#BF754C]"
                        }`}
                      >
                        Flexible
                      </button>
                    </div>

                    {/* Month Header & Controls */}
                    <div className="mt-4 flex items-center justify-between">
                      <button
                        type="button"
                        onClick={handlePrevMonth}
                        disabled={!canGoPrevMonth}
                        aria-label="Previous month"
                        className="w-9 h-9 rounded-lg border border-[#849481]/35 flex items-center justify-center text-[#203F39] hover:bg-[#F6F1E7] disabled:opacity-30 disabled:cursor-not-allowed transition-colors cursor-pointer"
                      >
                        <ChevronLeft className="w-4 h-4" />
                      </button>

                      <span className="font-display font-bold text-sm sm:text-base text-[#203F39]">
                        {MONTH_NAMES[viewMonth]} {viewYear}
                      </span>

                      <button
                        type="button"
                        onClick={handleNextMonth}
                        aria-label="Next month"
                        className="w-9 h-9 rounded-lg border border-[#849481]/35 flex items-center justify-center text-[#203F39] hover:bg-[#F6F1E7] transition-colors cursor-pointer"
                      >
                        <ChevronRight className="w-4 h-4" />
                      </button>
                    </div>

                    {/* Weekday Labels */}
                    <div className="mt-4 grid grid-cols-7 gap-1 text-center">
                      {WEEKDAYS.map((wd) => (
                        <span
                          key={wd}
                          className="text-[11px] font-bold uppercase tracking-wider text-[#6B7A74] py-1"
                        >
                          {wd}
                        </span>
                      ))}
                    </div>

                    {/* Calendar Day Grid */}
                    <div className="mt-1 grid grid-cols-7 gap-1">
                      {calendarCells.map((cell, idx) => {
                        if (cell.day === null) {
                          return <span key={`empty-${idx}`} className="h-9 sm:h-10" />;
                        }
                        const isSelected = preferredDate === cell.iso;
                        return (
                          <button
                            key={cell.iso}
                            type="button"
                            disabled={cell.isPast}
                            onClick={() => setPreferredDate(cell.iso)}
                            aria-pressed={isSelected}
                            className={`h-11 sm:h-10 rounded-lg text-xs sm:text-sm font-semibold transition-all flex items-center justify-center ${
                              cell.isPast
                                ? "text-[#849481]/40 cursor-not-allowed"
                                : isSelected
                                ? "bg-[#BF754C] text-white font-bold shadow-md scale-[1.04] cursor-pointer"
                                : cell.isToday
                                ? "bg-[#F6F1E7] text-[#203F39] ring-1 ring-[#BF754C] hover:bg-[#203F39] hover:text-white cursor-pointer"
                                : "text-[#26302E] hover:bg-[#F6F1E7] hover:text-[#203F39] cursor-pointer"
                            }`}
                          >
                            {cell.day}
                          </button>
                        );
                      })}
                    </div>

                    {/* Selected Date Summary Readout */}
                    <div className="mt-4 rounded-xl bg-[#FAF6EE] border border-[#849481]/40 px-3.5 py-2.5 flex items-center justify-between gap-2">
                      <div className="min-w-0">
                        <p className="text-[10px] font-bold uppercase tracking-wider text-[#6B7A74]">
                          Selected Date
                        </p>
                        <p className="text-xs sm:text-sm font-bold text-[#203F39] leading-snug">
                          {preferredDate
                            ? formatDateReadable(preferredDate)
                            : "Flexible — Tap a date or leave open"}
                        </p>
                      </div>
                      {preferredDate && (
                        <button
                          type="button"
                          onClick={() => setPreferredDate("")}
                          aria-label="Clear selected date"
                          className="p-1 rounded-md text-[#6B7A74] hover:text-[#203F39] hover:bg-white transition-colors cursor-pointer shrink-0"
                        >
                          <X className="w-4 h-4" />
                        </button>
                      )}
                    </div>
                  </div>

                  {/* Live Estimated Rate + Availability Inquiry Notice */}
                  <div className="mt-6 pt-4 border-t border-[#849481]/20 space-y-3">
                    <div className="flex items-baseline justify-between gap-2">
                      <div>
                        <span className="block text-[11px] font-bold uppercase tracking-wider text-[#203F39]">
                          Est. Charter Rate
                        </span>
                        <span className="block text-[11px] text-[#5A6864]">
                          {anglerMeta.shortLabel} · Per charter, not per person
                        </span>
                      </div>
                      <div className="text-right">
                        <motion.span
                          key={anglerMeta.rate}
                          initial={{ opacity: 0.4, y: -4 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.2 }}
                          className="block font-display text-2xl font-bold text-[#203F39] leading-none"
                        >
                          {anglerMeta.rate}
                        </motion.span>
                        <span className="text-[11px] font-semibold text-[#BF754C]">
                          $0 due today
                        </span>
                      </div>
                    </div>

                    <p className="flex items-start gap-2 text-xs text-[#495754] leading-relaxed">
                      <ShieldCheck className="w-4 h-4 text-[#BF754C] shrink-0 mt-0.5" />
                      <span>
                        <strong>Availability inquiry only:</strong> Not
                        an instant booking. Captain Jason will reach out personally to confirm your
                        date.
                      </span>
                    </p>
                  </div>
                </div>

                {/* RIGHT PANE: PARTY SIZE, CONTACT DETAILS & SUBMIT */}
                <div className="lg:col-span-7 p-6 sm:p-8 lg:p-9 flex flex-col justify-between">
                  <div className="space-y-4">
                    <div className="pb-4 border-b border-[#849481]/25 flex flex-wrap items-center justify-between gap-2">
                      <div>
                        <p className="text-[11px] font-bold uppercase tracking-wider text-[#BF754C]">
                          Step 2 of 2
                        </p>
                        <h3 className="font-display text-xl sm:text-2xl font-bold text-[#203F39]">
                          Request Charter Availability
                        </h3>
                      </div>
                      <span className="px-2.5 py-1 rounded-full bg-[#BF754C]/12 text-[#9F5C36] text-[11px] font-bold uppercase tracking-wider">
                        Pending Confirmation
                      </span>
                    </div>

                    {/* Number of Anglers: Interactive Stepper + Rate Tiers */}
                    <div className="rounded-2xl bg-white/80 border border-[#849481]/30 p-3.5 sm:p-4">
                      <div className="flex items-center justify-between gap-3">
                        <div>
                          <span className="block text-xs font-bold uppercase tracking-wider text-[#203F39]">
                            Number of Anglers
                          </span>
                          <span className="block text-xs text-[#5A6864] mt-0.5">
                            {anglerMeta.subNote}
                          </span>
                        </div>

                        <div className="inline-flex items-center gap-1.5 bg-[#FAF6EE] rounded-xl border border-[#849481]/40 p-1 shrink-0">
                          <button
                            type="button"
                            onClick={() => setAnglerCount((c) => Math.max(1, c - 1))}
                            disabled={anglerCount <= 1}
                            aria-label="Decrease number of anglers"
                            className="w-7 h-7 rounded-lg bg-white flex items-center justify-center text-[#203F39] hover:border-[#BF754C] disabled:opacity-30 disabled:cursor-not-allowed transition-colors cursor-pointer"
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <span className="w-8 text-center font-display text-sm sm:text-base font-bold text-[#203F39]">
                            {anglerCount === 5 ? "5+" : anglerCount}
                          </span>
                          <button
                            type="button"
                            onClick={() => setAnglerCount((c) => Math.min(5, c + 1))}
                            disabled={anglerCount >= 5}
                            aria-label="Increase number of anglers"
                            className="w-7 h-7 rounded-lg bg-white flex items-center justify-center text-[#203F39] hover:border-[#BF754C] disabled:opacity-30 disabled:cursor-not-allowed transition-colors cursor-pointer"
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>

                      <div className="mt-3 grid grid-cols-2 sm:grid-cols-4 gap-2">
                        {ANGLER_TIERS.map((tier) => {
                          const isActive =
                            (tier.count === 2 && anglerCount <= 2) ||
                            tier.count === anglerCount;
                          return (
                            <button
                              key={tier.label}
                              type="button"
                              onClick={() => setAnglerCount(tier.count)}
                              aria-pressed={isActive}
                              className={`px-2 py-2 rounded-xl border text-center transition-all cursor-pointer ${
                                isActive
                                  ? "bg-[#203F39] text-[#F6F1E7] border-[#203F39] shadow-xs"
                                  : "bg-white text-[#203F39] border-[#849481]/35 hover:border-[#BF754C]"
                              }`}
                            >
                              <span className="block text-[11px] font-bold leading-tight">
                                {tier.label}
                              </span>
                              <span
                                className={`block mt-0.5 text-[11px] font-semibold ${
                                  isActive ? "text-[#E5A780]" : "text-[#5A6864]"
                                }`}
                              >
                                {tier.rate}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Name */}
                    <div>
                      <label
                        htmlFor="booking-name"
                        className="block text-xs font-bold uppercase tracking-wider text-[#203F39] mb-1.5"
                      >
                        Name *
                      </label>
                      <input
                        id="booking-name"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Your full name"
                        className="w-full px-3.5 py-2.5 rounded-lg bg-white border border-[#849481]/40 focus:border-[#BF754C] focus:ring-2 focus:ring-[#BF754C]/20 focus:outline-none text-sm text-[#26302E] transition-colors"
                      />
                    </div>

                    {/* Email & Phone */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label
                          htmlFor="booking-email"
                          className="block text-xs font-bold uppercase tracking-wider text-[#203F39] mb-1.5"
                        >
                          Email *
                        </label>
                        <input
                          id="booking-email"
                          type="email"
                          required
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="you@email.com"
                          className="w-full px-3.5 py-2.5 rounded-lg bg-white border border-[#849481]/40 focus:border-[#BF754C] focus:ring-2 focus:ring-[#BF754C]/20 focus:outline-none text-sm text-[#26302E] transition-colors"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="booking-phone"
                          className="block text-xs font-bold uppercase tracking-wider text-[#203F39] mb-1.5"
                        >
                          Phone *
                        </label>
                        <input
                          id="booking-phone"
                          type="tel"
                          inputMode="tel"
                          autoComplete="tel"
                          required
                          pattern={PHONE_PATTERN}
                          title={PHONE_TITLE}
                          maxLength={16}
                          value={phone}
                          onChange={(e) => setPhone(formatPhoneInput(e.target.value))}
                          placeholder="(504) 555-0192"
                          className="w-full px-3.5 py-2.5 rounded-lg bg-white border border-[#849481]/40 focus:border-[#BF754C] focus:ring-2 focus:ring-[#BF754C]/20 focus:outline-none text-sm text-[#26302E] transition-colors"
                        />
                      </div>
                    </div>

                    {/* Message / Questions */}
                    <div>
                      <label
                        htmlFor="booking-notes"
                        className="block text-xs font-bold uppercase tracking-wider text-[#203F39] mb-1.5"
                      >
                        Message / Questions
                      </label>
                      <textarea
                        id="booking-notes"
                        rows={2}
                        value={notes}
                        onChange={(e) => setNotes(e.target.value)}
                        placeholder="Any questions about start times, experience levels, or special requests..."
                        className="w-full px-3.5 py-2.5 rounded-lg bg-white border border-[#849481]/40 focus:border-[#BF754C] focus:ring-2 focus:ring-[#BF754C]/20 focus:outline-none text-sm text-[#26302E] transition-colors resize-none"
                      />
                    </div>
                  </div>

                  {/* Primary Submit CTA + Prefer-to-Talk Contact Line */}
                  <div className="mt-6 space-y-3">
                    <button
                      type="submit"
                      className="btn-copper w-full py-3.5 px-6 rounded-xl text-white text-sm font-bold uppercase tracking-wider inline-flex items-center justify-center gap-2.5 cursor-pointer"
                    >
                      <Send className="w-4 h-4" />
                      Request Charter Availability
                    </button>

                    <p className="text-center text-xs sm:text-sm text-[#495754]">
                      Prefer to talk? Call Captain Jason at{" "}
                      <a
                        href={SITE_INFO.phoneHref}
                        className="text-[#203F39] hover:text-[#BF754C] underline underline-offset-4 transition-colors"
                      >
                        {SITE_INFO.phone}
                      </a>
                      .
                    </p>
                  </div>
                </div>
              </form>
            )}
          </motion.div>
        </div>
      </section>

      {/* Slim Animated Coastal Rope & Hooked Catches Seam Divider */}
      <AnimatedFishingRopeDivider />

      <SiteFooter />

    </>
  );
}
