import type { Metadata } from "next";
import InteriorPage from "@/components/InteriorPage";
import LegalDocument from "@/components/interior/LegalDocument";
import charter from "../../../scraped/legacy/pages/louisiana-fishing-trips-charter-info.json";
import faqs from "../../../scraped/legacy/pages/fishing-charter-faqs.json";
import lodging from "../../../scraped/legacy/pages/lodging.json";

const charterCopy = charter.blocks.map((block) => block.text);
const faqCopy = faqs.blocks.map((block) => block.text);
const lodgingCopy = lodging.blocks.map((block) => block.text);

export const metadata: Metadata = {
  title: "Terms and Conditions | New Orleans Style Fishing Charters",
  description: charterCopy[12],
};

function published(question: string) {
  const index = faqCopy.indexOf(question);
  return [
    { type: "h3", text: faqCopy[index] },
    { type: "p", text: faqCopy[index + 1] },
  ];
}

const blocks = [
  { type: "h1", text: "Terms and Conditions" },
  { type: "h2", text: charterCopy[1] },
  { type: "h4", text: charterCopy[2] },
  { type: "p", text: charterCopy[3] },
  { type: "p", text: charterCopy[4] },
  { type: "h4", text: charterCopy[5] },
  { type: "p", text: charterCopy[6] },
  { type: "h4", text: charterCopy[7] },
  { type: "p", text: charterCopy[8] },
  { type: "h2", text: charterCopy[9] },
  { type: "p", text: charterCopy[10] },
  { type: "p", text: charterCopy[11] },
  { type: "p", text: charterCopy[12] },
  { type: "h2", text: charterCopy[15] },
  { type: "h4", text: charterCopy[16] },
  { type: "p", text: charterCopy[17] },
  { type: "h4", text: charterCopy[18] },
  { type: "p", text: charterCopy[19] },
  { type: "h4", text: charterCopy[20] },
  { type: "p", text: charterCopy[21] },
  { type: "p", text: charterCopy[22] },
  { type: "p", text: charterCopy[23] },
  { type: "p", text: charterCopy[24] },
  { type: "h2", text: faqCopy[1] },
  ...published("Q: Is alcohol allowed?"),
  ...published("Q: Are tips included in the charter cost?"),
  ...published("Q: Do we have to keep the fish we catch?"),
  ...published("Q: What is included in the cost of the charter?"),
  ...published("Q: What happens if the weather is too bad to go the day of our scheduled trip?"),
  ...published("Q: What is the most people you can take out on a charter?"),
  ...published("Q: Will there be other fisherman on my charter?"),
  ...published("Q: What forms of payment do you accept?"),
  ...published("Q: Do you have an age requirement?"),
  ...published("Q: Do you guarantee we catch fish?"),
  { type: "h2", text: faqCopy.find((text) => text === "Fishing FAQs") || "" },
  ...published("Q: What are the limits on the fish we’re catching?"),
  ...published("Q: Can you pack and ship fish home for us?"),
  ...published("Q: How much does it cost to ship fish home?"),
  { type: "h2", text: lodgingCopy[0] },
  { type: "p", text: lodgingCopy[15] },
  { type: "p", text: lodgingCopy[16] },
];

export default function TermsPage() {
  return (
    <InteriorPage title="Terms and Conditions">
      <LegalDocument
        blocks={blocks}
        links={[
          {
            phrase: "Louisiana Wildlife automated license website",
            href: "http://www.wlf.louisiana.gov/recreational-fishing-licenses",
          },
          { phrase: "(504)333-0286", href: "tel:5043330286" },
        ]}
      />
    </InteriorPage>
  );
}
