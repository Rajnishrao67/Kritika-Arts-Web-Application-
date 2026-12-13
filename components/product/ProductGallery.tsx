"use client";

import Image from "next/image";
import { useState } from "react";
import { motion } from "framer-motion";
import { ZoomIn, ZoomOut } from "lucide-react";
import type { FrameShape, SanityImageObject } from "@/lib/catalog";
import { ArchFrame } from "@/components/ui/ArchFrame";

interface ProductGalleryProps {
  images: SanityImageObject[];
  title: string;
  frameShape: FrameShape;
}

export function ProductGallery({
  images,
  title,
  frameShape,
}: ProductGalleryProps) {
  const [selected, setSelected] = useState(0);
  const [zoomed, setZoomed] = useState(false);

  const activeImage = images[selected] ?? images[0];

  return (
    <div className="space-y-4">
      <div className="relative">
        <ArchFrame shape={frameShape} className="aspect-square bg-white">
          <motion.div
            animate={{ scale: zoomed ? 1.38 : 1 }}
            transition={{ duration: 0.25 }}
            className="relative h-full w-full cursor-zoom-in"
            onClick={() => setZoomed((z) => !z)}
          >
            <Image
              src={activeImage.src}
              alt={activeImage.alt || `${title} — view ${selected + 1}`}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
              placeholder={activeImage.blurDataURL ? "blur" : "empty"}
              blurDataURL={activeImage.blurDataURL}
              className="object-cover"
            />
          </motion.div>
        </ArchFrame>

        <button
          type="button"
          onClick={() => setZoomed((z) => !z)}
          aria-label={zoomed ? "Zoom out product photo" : "Zoom in product photo"}
          className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-sm border border-stone bg-marble/95 px-3 py-1.5 text-xs font-medium text-umber hover:border-brass-deep"
        >
          {zoomed ? (
            <>
              <ZoomOut className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Reset zoom</span>
            </>
          ) : (
            <>
              <ZoomIn className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Zoom</span>
            </>
          )}
        </button>
      </div>

      <div className="grid grid-cols-4 gap-3" role="listbox" aria-label="Product angles">
        {images.map((img, idx) => (
          <button
            key={img.src}
            type="button"
            role="option"
            aria-selected={selected === idx}
            onClick={() => {
              setSelected(idx);
              setZoomed(false);
            }}
            className={`relative aspect-square overflow-hidden border bg-white transition-colors ${
              selected === idx
                ? "border-brass-deep ring-1 ring-brass-deep"
                : "border-stone hover:border-umber-muted"
            }`}
          >
            <Image
              src={img.src}
              alt={img.alt || `${title} thumbnail ${idx + 1}`}
              fill
              sizes="120px"
              placeholder={img.blurDataURL ? "blur" : "empty"}
              blurDataURL={img.blurDataURL}
              className="object-cover"
            />
          </button>
        ))}
      </div>
    </div>
  );
}
