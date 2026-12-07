import type { Metadata } from "next";
import InteriorPage from "@/components/InteriorPage";
import LegalDocument from "@/components/interior/LegalDocument";
import record from "../../../scraped/legacy/pages/privacy-policy.json";

export const metadata: Metadata = {
  title: "Privacy Policy | New Orleans Style Fishing Charters",
  description: record.blocks[1]?.text || record.title,
};

export default function PrivacyPolicyPage() {
  return (
    <InteriorPage title={record.blocks[0].text}>
      <LegalDocument
        blocks={record.blocks}
        links={[{ phrase: "Terms and Conditions", href: "/terms-and-conditions" }]}
      />
    </InteriorPage>
  );
}
