import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import BookingAndFooter from "@/components/BookingAndFooter";

export const metadata: Metadata = {
  title: "Contact Us | New Orleans Style Fishing Charters",
  description:
    "Call Captain Jason or send a charter request. New Orleans Style Fishing Charters, Joe's Landing, Lafitte.",
};

export default function ContactPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#F6F1E7]">
      <Navbar />
      <div className="pt-44">
        <BookingAndFooter />
      </div>
    </div>
  );
}
