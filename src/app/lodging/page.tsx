import type { Metadata } from "next";
import InteriorPage from "@/components/InteriorPage";
import { LODGING_INFO, SITE_INFO } from "@/data/charterData";

export const metadata: Metadata = {
  title: "Lodging | New Orleans Style Fishing Charters",
  description:
    "Waterfront guest house near Joe's Landing in Lafitte. Two bedrooms, sleeps up to 8, from $200 a night.",
};

const ROOMS = [
  {
    name: "Master bedroom",
    beds: ["1 queen bed", "1 twin-over-full bunk", "1 twin-over-twin bunk"],
  },
  {
    name: "Bedroom 2",
    beds: ["1 full bed", "1 twin-over-full bunk"],
  },
];

export default function LodgingPage() {
  return (
    <InteriorPage
      eyebrow="Stay on the water"
      title="Waterfront Guest House"
      lede="New Orleans Style Fishing Charters has a guest house available to rent, a short stay from the launch at Joe's Landing."
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <img
          src="/images/real/guest-house-living.jpg"
          alt="Living room inside the waterfront guest house"
          className="w-full aspect-[16/10] object-cover rounded-2xl"
        />
        <img
          src="/images/real/guest-house-bedroom.jpg"
          alt="Bedroom inside the waterfront guest house"
          className="w-full aspect-[16/10] object-cover rounded-2xl"
        />
      </div>

      <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="rounded-2xl bg-[#152B27] text-[#F6F1E7] px-5 py-5 md:col-span-1">
          <p className="text-xs uppercase tracking-[0.16em] font-bold text-[#E5A780]">The house</p>
          <p className="mt-2 font-display text-2xl font-bold">2 bedrooms · 1½ baths</p>
          <p className="mt-2 text-sm text-[#F6F1E7]/85">Sleeps up to 8</p>
        </div>
        <div className="rounded-2xl bg-white border border-[#849481]/40 px-5 py-5 md:col-span-2">
          <p className="text-xs uppercase tracking-[0.16em] font-bold text-[#BF754C]">Rates</p>
          <p className="mt-2 text-[#203F39] font-semibold">{LODGING_INFO.baseRate}</p>
          <p className="mt-1 text-[#455350]">{LODGING_INFO.extraGuestRate}</p>
          <p className="mt-1 text-[#455350]">{LODGING_INFO.cleaningFee}</p>
        </div>
      </div>

      <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
        {ROOMS.map((room) => (
          <div key={room.name} className="rounded-2xl bg-[#FAF6EE] border border-[#849481]/35 px-5 py-5">
            <h2 className="font-display text-xl font-bold text-[#203F39]">{room.name}</h2>
            <ul className="mt-3 space-y-1 text-[#455350]">
              {room.beds.map((bed) => (
                <li key={bed}>{bed}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <p className="mt-8 text-[#455350] leading-relaxed">
        Both rooms have TVs that are streaming-ready. The house also has Wi-Fi, a washer and dryer,
        a coffee pot, a microwave, and a BBQ pit. Call {SITE_INFO.phone} to pair a night at the
        house with your charter.
      </p>
    </InteriorPage>
  );
}
