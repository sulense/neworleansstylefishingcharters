import type { Metadata } from "next";
import InteriorPage from "@/components/InteriorPage";

export const metadata: Metadata = {
  title: "Fishing Blog | New Orleans Style Fishing Charters",
};

export default function BlogPage() {
  return <InteriorPage title="Fishing Blog" />;
}
