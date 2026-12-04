import type { Metadata } from "next";
import InteriorPage from "@/components/InteriorPage";
import { GALLERY_PHOTOS, SITE_INFO } from "@/data/charterData";

export const metadata: Metadata = {
  title: "Gallery | New Orleans Style Fishing Charters",
  description:
    "Redfish, speckled trout, and charter photos from New Orleans Style Fishing Charters in Lafitte.",
};

const INSTAGRAM = [
  { src: "/images/real/instagram/2026-11-12.jpg", alt: "Two anglers with redfish at the cleaning table, November 12, 2026" },
  { src: "/images/real/instagram/2026-11-11.jpg", alt: "Couple with a redfish catch, November 11, 2026" },
  { src: "/images/real/instagram/2026-11-10.jpg", alt: "Two anglers with a mixed catch, November 10, 2026" },
  { src: "/images/real/instagram/2026-11-09.jpg", alt: "Anglers with redfish, November 9, 2026" },
  { src: "/images/real/instagram/2026-11-08.jpg", alt: "Three anglers with redfish, November 8, 2026" },
  { src: "/images/real/instagram/2026-11-07.jpg", alt: "Three anglers with redfish, November 7, 2026" },
];

export default function GalleryPage() {
  return (
    <InteriorPage
      eyebrow="On the water"
      title="Fishing Charter Photo Gallery"
      lede="Rod-and-reel charter fishing near New Orleans, plus recent catches from the charter Instagram."
    >
      <a
        href={SITE_INFO.instagramUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex mb-6 font-bold text-[#BF754C] hover:text-[#203F39]"
      >
        View Instagram →
      </a>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {INSTAGRAM.map((photo) => (
          <img key={photo.src} src={photo.src} alt={photo.alt} className="w-full aspect-[4/3] object-cover rounded-2xl" />
        ))}
        {GALLERY_PHOTOS.map((photo) => (
          <figure key={photo.id} className="rounded-2xl overflow-hidden bg-[#152B27]">
            <img src={photo.src} alt={photo.alt} className="w-full aspect-[4/3] object-cover" />
          </figure>
        ))}
      </div>
    </InteriorPage>
  );
}
