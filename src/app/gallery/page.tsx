import type { Metadata } from "next";
import InteriorPage from "@/components/InteriorPage";
import { PhotoGrid, SectionHeading } from "@/components/interior/Frames";
import { legacyImageSrc } from "@/lib/legacyImage";
import record from "../../../scraped/legacy/pages/new-orleans-fishing-charter-gallery.json";

export const metadata: Metadata = {
  title: "Fishing Charter Photo Gallery | New Orleans Style Fishing Charters",
  description: record.blocks[1]?.text || record.title,
};

export default function GalleryPage() {
  const profile = record.images[0];
  const posts = record.images.slice(1);

  return (
    <InteriorPage title={record.blocks[0].text}>
      <SectionHeading title={record.blocks[1].text} />
      <div className="mt-8 lg:mt-10 flex items-center justify-center gap-3">
          {profile?.file ? (
            <img
              src={legacyImageSrc(profile.file)}
              alt={profile.alt || ""}
              className="w-12 h-12 rounded-full object-cover ring-2 ring-[#BF754C]/60"
            />
          ) : null}
          <h3 className="font-display text-lg font-bold text-[#203F39]">{record.blocks[2].text}</h3>
        </div>
      <div className="mt-10 lg:mt-12">
        <PhotoGrid images={posts} captions={false} />
      </div>
    </InteriorPage>
  );
}
