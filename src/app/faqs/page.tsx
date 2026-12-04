import type { Metadata } from "next";
import InteriorPage from "@/components/InteriorPage";
import { SITE_INFO } from "@/data/charterData";

export const metadata: Metadata = {
  title: "FAQs | New Orleans Style Fishing Charters",
  description:
    "Answers about charter length, what to bring, licenses, fishing grounds, lodging, and transportation from New Orleans.",
};

const GROUPS: { title: string; items: { q: string; a: string }[] }[] = [
  {
    title: "Fishing logistics",
    items: [
      { q: "How long are the charters?", a: "5 hours." },
      {
        q: "What time does the charter start?",
        a: "Typically just before sunrise. Later starts can usually be arranged. In July and August we try to get on the water as early as possible.",
      },
      { q: "Do you offer evening trips?", a: "Evening trips are sometimes available depending on scheduling." },
      {
        q: "Is alcohol allowed?",
        a: "Yes. Alcohol is allowed but not provided. Please avoid glass bottles.",
      },
      {
        q: "Are tips included?",
        a: "Tips are not included. They are accepted and appreciated, but not expected.",
      },
      {
        q: "What should I bring?",
        a: "Dress for the weather and bring your fishing license, sunglasses, sunblock, and any food or drinks you want. Bring a cooler if you plan to take fillets home.",
      },
      {
        q: "Do we have to keep the fish we catch?",
        a: "It is your choice to keep fish or release them.",
      },
      {
        q: "What is included?",
        a: "Rods and reels, bait, tackle, ice, fuel, and bottled water for a 5-hour trip. We also clean your catch.",
      },
      {
        q: "What if the weather is too bad?",
        a: "We may wait for the weather to pass and fish later, or reschedule if we have an opening. If we cannot fish because of inclement weather, no deposit is charged.",
      },
      {
        q: "Do you guarantee we catch fish?",
        a: "We don't guarantee a catch. We do guarantee 100% of our effort to make the day the best it can be.",
      },
      {
        q: "How many people can come?",
        a: "A maximum of 4 customers per boat. More than 4 customers can be set up on multiple boats. We run 3–4 boats a day most days.",
      },
      {
        q: "Will other anglers be on my charter?",
        a: "No. These are private charters. The only people on the boat are the captain, you, and your guests.",
      },
      {
        q: "What forms of payment do you accept?",
        a: SITE_INFO.paymentMethods + ".",
      },
      { q: "Is there an age requirement?", a: "Anyone 4 years old or older is welcome." },
    ],
  },
  {
    title: "Transportation and lodging",
    items: [
      {
        q: "How far are you from Bourbon Street?",
        a: "Around 20 miles, about a 45-minute drive.",
      },
      {
        q: "What if I don't have a car?",
        a: "Call Tony at Gone Fishing Transportation, (504) 913-4638, and tell him Captain Jason sent you. They have worked with the charter for years and give customers a good round-trip rate.",
      },
      {
        q: "Can I get a Lyft or Uber?",
        a: "You can get a ride down, but return pickups from Lafitte are usually out of range. Plan the return with Tony.",
      },
      {
        q: "Do you have lodging nearby?",
        a: "Yes. A furnished waterfront guest house sleeps up to eight and is rented nightly. Photos and rates are on the lodging page.",
      },
    ],
  },
  {
    title: "The fishing",
    items: [
      {
        q: "Where do we fish?",
        a: "The backwater marsh, lakes, bays, and bayous in and around the Lafitte and Barataria estuary, usually in less than 5 feet of water. This is inshore fishing, not offshore.",
      },
      {
        q: "What can we expect to catch?",
        a: "The main targets are redfish and speckled trout, along with sheepshead, black drum, and flounder.",
      },
      {
        q: "What are the limits?",
        a: "Limits change, so confirm with LDWF before your trip. As published on the current site: redfish 5 per person, 16–27 inches; speckled trout 25 per person, 12-inch minimum; black drum follows the redfish rule.",
      },
      {
        q: "Can you pack and ship fish home?",
        a: "Yes. Louisiana Dry Ice & Shipping Co. can freeze, package, and ship your catch in the U.S. Call Patrick Peaden at (504) 333-0286.",
      },
      {
        q: "What is the easiest way to book?",
        a: `Call Captain Jason at ${SITE_INFO.phone} or use the contact form.`,
      },
    ],
  },
];

export default function FaqsPage() {
  return (
    <InteriorPage
      eyebrow="Before you go"
      title="Fishing Charter FAQs"
      lede="Straight answers from Captain Jason about the trip, the fishing, and getting to Lafitte."
    >
      <div className="space-y-12">
        {GROUPS.map((group) => (
          <section key={group.title}>
            <h2 className="font-display text-2xl font-bold text-[#203F39]">{group.title}</h2>
            <div className="mt-4 divide-y divide-[#849481]/30 border-y border-[#849481]/30">
              {group.items.map((item) => (
                <div key={item.q} className="py-4">
                  <h3 className="font-bold text-[#203F39]">{item.q}</h3>
                  <p className="mt-1.5 text-[#455350] leading-relaxed">{item.a}</p>
                </div>
              ))}
            </div>
          </section>
        ))}
      </div>
    </InteriorPage>
  );
}
