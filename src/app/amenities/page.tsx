import type { Metadata } from "next";
import Link from "next/link";
import InteriorPage from "@/components/InteriorPage";
import { SITE_INFO } from "@/data/charterData";

export const metadata: Metadata = {
  title: "Amenities | New Orleans Style Fishing Charters",
  description:
    "Transportation, fish shipping, lodging, and local restaurants for your New Orleans fishing charter.",
};

export default function AmenitiesPage() {
  return (
    <InteriorPage
      eyebrow="Around the trip"
      title="Amenities"
      lede="The day on the water is the main event. These are the extras that make the rest of the trip easy, from the ride down to getting your catch home."
    >
      <div className="space-y-6">
        <article className="rounded-2xl bg-white border border-[#849481]/35 p-6 sm:p-7">
          <p className="text-xs uppercase tracking-[0.16em] font-bold text-[#BF754C]">Transportation</p>
          <h2 className="mt-2 font-display text-2xl font-bold text-[#203F39]">Gone Fishing Transportation</h2>
          <p className="mt-3 text-[#455350] leading-relaxed">
            Give Tony a call for airport pickup, a round trip for your charter, a tour of the city,
            or any other ride you need while you are in town. He can handle any size party. The
            service is locally owned and runs by appointment. Mention Captain Jason Shilling so you
            get the charter rate.
          </p>
          <a href={SITE_INFO.transportPartner.phoneHref} className="mt-4 inline-block font-bold text-[#203F39] hover:text-[#BF754C]">
            {SITE_INFO.transportPartner.contact} · {SITE_INFO.transportPartner.phone}
          </a>
        </article>

        <article className="rounded-2xl bg-white border border-[#849481]/35 p-6 sm:p-7">
          <p className="text-xs uppercase tracking-[0.16em] font-bold text-[#BF754C]">Shipping</p>
          <h2 className="mt-2 font-display text-2xl font-bold text-[#203F39]">{SITE_INFO.shippingPartner.name}</h2>
          <p className="mt-3 text-[#455350] leading-relaxed">
            If you want your catch shipped home, Patrick and his staff can freeze, package, and ship
            it anywhere in the U.S.
          </p>
          <p className="mt-3 text-[#455350]">
            {SITE_INFO.shippingPartner.contact}
            <br />
            <a href={SITE_INFO.shippingPartner.phoneHref} className="font-bold text-[#203F39] hover:text-[#BF754C]">
              {SITE_INFO.shippingPartner.phone}
            </a>
            <br />
            {SITE_INFO.shippingPartner.address}
          </p>
        </article>

        <article className="rounded-2xl bg-white border border-[#849481]/35 p-6 sm:p-7">
          <p className="text-xs uppercase tracking-[0.16em] font-bold text-[#BF754C]">Lodging</p>
          <h2 className="mt-2 font-display text-2xl font-bold text-[#203F39]">Waterfront guest house</h2>
          <p className="mt-3 text-[#455350] leading-relaxed">
            Two bedrooms and one and a half baths, sleeping up to eight. Streaming-ready TVs, Wi-Fi,
            washer and dryer, coffee pot, microwave, and a BBQ pit. $200 a night for up to 4 guests,
            $25 a night for each extra guest up to 8, plus a $75 cleaning fee.
          </p>
          <Link href="/lodging" className="mt-4 inline-block font-bold text-[#BF754C] hover:text-[#203F39]">
            See the house →
          </Link>
        </article>

        <article className="rounded-2xl bg-white border border-[#849481]/35 p-6 sm:p-7">
          <p className="text-xs uppercase tracking-[0.16em] font-bold text-[#BF754C]">A meal after</p>
          <h2 className="mt-2 font-display text-2xl font-bold text-[#203F39]">Places to eat</h2>
          <ul className="mt-3 space-y-2">
            {SITE_INFO.restaurants.map((place) => (
              <li key={place.name}>
                <a href={place.href} target="_blank" rel="noopener noreferrer" className="font-semibold text-[#203F39] hover:text-[#BF754C]">
                  {place.name}
                </a>
              </li>
            ))}
          </ul>
        </article>
      </div>
    </InteriorPage>
  );
}
