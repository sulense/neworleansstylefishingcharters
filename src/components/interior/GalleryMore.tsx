"use client";

import { useState } from "react";
import { PhotoGrid } from "@/components/interior/Frames";

const PAGE_SIZE = 9;

export default function GalleryMore({ images }: { images: { file: string; alt: string }[] }) {
  const [count, setCount] = useState(PAGE_SIZE);
  const shown = images.slice(0, count);
  const remaining = images.length - shown.length;

  return (
    <>
      <PhotoGrid images={shown} captions={false} />
      {remaining > 0 ? (
        <button
          type="button"
          onClick={() => setCount((current) => Math.min(current + PAGE_SIZE, images.length))}
          className="btn-copper mt-10 lg:mt-12 mx-auto flex items-center justify-center px-8 py-4 rounded-xl text-white text-sm font-extrabold uppercase tracking-wider"
        >
          Load More
        </button>
      ) : null}
    </>
  );
}
