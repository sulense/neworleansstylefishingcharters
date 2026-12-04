import type { Metadata } from "next";
import Link from "next/link";
import InteriorPage from "@/components/InteriorPage";
import { SITE_INFO } from "@/data/charterData";

export const metadata: Metadata = {
  title: "Charter Info | New Orleans Style Fishing Charters",
  description:
    "Private 5-hour New Orleans inshore fishing charters from Joe's Landing in Lafitte. Pricing, what's included, and the cancellation policy.",
};

const RATES = [
  { people: "1–2 people", price: "$550", note: "All inclusive. Total cost, not per person." },
  { people: "3 people", price: "$600", note: "All inclusive. Total cost, not per person." },
  { people: "4 people", price: "$650", note: "All inclusive. Total cost, not per person." },
  { people: "", price: "", note: "More than 4 anglers will call for multi-boat prices." },
];

const INCLUDED = [
  { title: "Boat & Captain", detail: "Including all gas and oil." },
  { title: "Fishing Equipment", detail: "Rod, reel, bait, and tackle." },
  { title: "Cleaning & Packing", detail: "Your catch will be ready to cook and enjoy." },
];

export default function CharterInfoPage() {
  return (
    <InteriorPage
      eyebrow="Lafitte, Louisiana"
      title="Fishing Charter Info"
      lede="Your New Orleans fishing charter begins at safe light from Joe's Landing and runs for 5 hours. Evening charters are also available. Call for more information."
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {RATES.map((rate) => (
          <div key={rate.people || rate.note} className="rounded-2xl bg-[#FAF6EE] border border-[#849481]/40 px-4 py-6 text-center">
            {rate.people ? (
              <p className="text-sm font-bold uppercase tracking-wider text-[#BF754C] whitespace-nowrap">{rate.people}</p>
            ) : null}
            {rate.price ? (
              <p className="mt-2 font-display text-5xl font-bold text-[#203F39] whitespace-nowrap">{rate.price}</p>
            ) : null}
            <p
              className={
                rate.price
                  ? "mt-2 text-sm text-[#455350] whitespace-nowrap"
                  : "mt-3 font-display text-lg font-bold text-[#203F39] leading-snug"
              }
            >
              {rate.note}
            </p>
          </div>
        ))}
      </div>

      <div className="mt-10 space-y-4 text-[15px] sm:text-base leading-relaxed text-[#3D4A47]">
        <p>
          Captain Jason and his team of licensed captains take you on a private five-hour charter
          aboard 22 to 25 ft custom bay boats. Each boat holds up to four anglers, and multi-boat
          trips are available for larger groups with advance notice.
        </p>
        <p>
          Fishing isn&apos;t just for the experienced. If you have only fished a few times, or this
          is your first time, Captain Jason can have you reeling in fish in no time. A visit to New
          Orleans isn&apos;t complete until you have fished the marsh and bayous of Lafitte.
        </p>
        <p>
          A Louisiana fishing license is required for anyone 18 and older and can be purchased in
          advance through the Louisiana Wildlife and Fisheries license site. A ${SITE_INFO.deposit}{" "}
          deposit is required to reserve the boat for the day. A seven-day advance cancellation
          notice is required for return of the full deposit.
        </p>
      </div>

      <h2 className="mt-12 font-display text-2xl sm:text-3xl font-bold text-[#203F39]">
        Charter fees cover
      </h2>
      <div className="mt-5 grid grid-cols-1 sm:grid-cols-3 gap-4">
        {INCLUDED.map((item) => (
          <div key={item.title} className="rounded-2xl bg-[#152B27] text-[#F6F1E7] px-5 py-5">
            <h3 className="font-display text-lg font-bold">{item.title}</h3>
            <p className="mt-2 text-sm text-[#F6F1E7]/85">{item.detail}</p>
          </div>
        ))}
      </div>

      <p className="mt-8 text-[#455350]">
        Round-trip transportation from downtown is available, and lodging and fishing packages can
        be arranged.{" "}
        <Link href="/contact" className="font-bold text-[#BF754C] hover:text-[#203F39]">
          Request a date
        </Link>{" "}
        or call {SITE_INFO.phone}.
      </p>
    </InteriorPage>
  );
}
