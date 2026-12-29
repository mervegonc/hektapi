"use client";

import { useState } from "react";
import Image from "next/image";

interface ProductGalleryProps {
  images: string[];
  title: string;
}

export default function ProductGallery({ images, title }: ProductGalleryProps) {
  const [activeIndex, setActiveIndex] = useState(0);

  const safeIndex =
    images.length === 0 ? 0 : Math.min(activeIndex, images.length - 1);

  const goPrev = () =>
    setActiveIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));

  const goNext = () =>
    setActiveIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));

  return (
    <div className="space-y-4">
      <div
        className="relative overflow-hidden rounded-2xl border border-gray-100 bg-gray-50"
        style={{ aspectRatio: "1/1" }}
      >
        {images.length > 0 ? (
          <Image
            src={images[safeIndex]}
            alt={`${title} - görsel ${safeIndex + 1}`}
            fill
            className="object-contain p-8"
            sizes="(max-width: 1024px) 100vw, 50vw"
            priority
          />
        ) : (
          <div className="flex h-full items-center justify-center">
            <span className="text-8xl opacity-10">⚗️</span>
          </div>
        )}

        {images.length > 1 && (
          <>
            <button
              type="button"
              onClick={goPrev}
              aria-label="Önceki görsel"
              className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full border border-gray-200 bg-white/95 px-3.5 py-2 text-lg font-bold text-navy-950 shadow-sm transition hover:bg-white"
            >
              ‹
            </button>
            <button
              type="button"
              onClick={goNext}
              aria-label="Sonraki görsel"
              className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full border border-gray-200 bg-white/95 px-3.5 py-2 text-lg font-bold text-navy-950 shadow-sm transition hover:bg-white"
            >
              ›
            </button>
            <span className="absolute bottom-3 right-3 rounded-full bg-navy-950/80 px-2.5 py-1 text-xs font-semibold text-white">
              {safeIndex + 1} / {images.length}
            </span>
          </>
        )}
      </div>

      {images.length > 1 && (
        <div className="grid grid-cols-3 gap-3 sm:grid-cols-4">
          {images.map((img, idx) => {
            const active = idx === safeIndex;
            return (
              <button
                key={`${img}-${idx}`}
                type="button"
                onClick={() => setActiveIndex(idx)}
                className={`relative aspect-square overflow-hidden rounded-xl border-2 bg-white p-2 transition ${
                  active
                    ? "border-accent ring-2 ring-accent/30"
                    : "border-gray-200 opacity-75 hover:opacity-100"
                }`}
              >
                <Image
                  src={img}
                  alt={`${title} küçük görsel ${idx + 1}`}
                  fill
                  className="object-contain p-1.5"
                  sizes="160px"
                  loading="lazy"
                />
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
