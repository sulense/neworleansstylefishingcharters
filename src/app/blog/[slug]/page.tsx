import type { Metadata } from "next";
import InteriorPage from "@/components/InteriorPage";

export const metadata: Metadata = {
  title: "Fishing Blog | New Orleans Style Fishing Charters",
};

export function generateStaticParams() {
  return [];
}

export default function BlogPostPage() {
  return <InteriorPage title="Fishing Blog" />;
}
