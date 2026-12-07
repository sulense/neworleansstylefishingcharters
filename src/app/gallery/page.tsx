import type { Metadata } from "next";
import InteriorPage from "@/components/InteriorPage";
import GalleryMore from "@/components/interior/GalleryMore";
import Reveal from "@/components/interior/Reveal";
import { SectionHeading } from "@/components/interior/Frames";
import { getGalleryPhotos } from "@/lib/galleryPhotos";
import { legacyImageSrc } from "@/lib/legacyImage";
import record from "../../../scraped/legacy/pages/new-orleans-fishing-charter-gallery.json";

export const metadata: Metadata = {
  title: "Fishing Charter Photo Gallery | New Orleans Style Fishing Charters",
  description: record.blocks[1]?.text || record.title,
};

export default function GalleryPage() {
  const { profile, photos } = getGalleryPhotos();

  return (
    <InteriorPage title={record.blocks[0].text}>
      <SectionHeading title={record.blocks[1].text} />
      <Reveal className="mt-8 lg:mt-10 flex items-center justify-center gap-3">
        {profile?.file ? (
          <img
            src={legacyImageSrc(profile.file)}
            alt={profile.alt || ""}
            className="w-12 h-12 rounded-full object-cover ring-2 ring-[#BF754C]/60"
          />
        ) : null}
        <h3 className="font-display text-lg font-bold text-[#203F39]">{record.blocks[2].text}</h3>
      </Reveal>
      <div className="mt-10 lg:mt-12">
        <GalleryMore images={photos} />
      </div>
    </InteriorPage>
  );
}
