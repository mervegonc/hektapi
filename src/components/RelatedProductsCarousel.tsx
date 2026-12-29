"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";

export interface RelatedProductItem {
  id: string;
  name: string;
  slug: string;
  image_url: string | null;
}

interface RelatedProductsCarouselProps {
  categoryName: string;
  categorySlug: string;
  items: RelatedProductItem[];
}

export default function RelatedProductsCarousel({
  categoryName,
  categorySlug,
  items,
}: RelatedProductsCarouselProps) {
  const [startIndex, setStartIndex] = useState(0);

  if (items.length === 0) return null;

  const visibleCount = Math.min(3, items.length);
  const maxStart = Math.max(0, items.length - visibleCount);

  const visibleItems = Array.from({ length: visibleCount }, (_, offset) => {
    const idx =
      items.length <= visibleCount
        ? offset
        : (startIndex + offset) % items.length;
    return items[idx];
  });

  const prev = () =>
    setStartIndex((i) => (i === 0 ? Math.max(0, items.length - 1) : i - 1));
  const next = () => setStartIndex((i) => (i + 1) % items.length);

  return (
    <div className="mt-16">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-xl font-black text-navy-950">
          {categoryName} — Diğer Ürünler
        </h2>

        <div className="flex items-center gap-2">
          {items.length > 1 && (
            <>
              <button
                type="button"
                onClick={prev}
                aria-label="Önceki ürünler"
                className="rounded-lg border border-gray-200 bg-white px-3.5 py-2 text-sm font-bold text-navy-950 transition hover:bg-gray-50"
              >
                ← Önceki
              </button>
              <button
                type="button"
                onClick={next}
                aria-label="Sonraki ürünler"
                className="rounded-lg border border-gray-200 bg-white px-3.5 py-2 text-sm font-bold text-navy-950 transition hover:bg-gray-50"
              >
                Sonraki →
              </button>
            </>
          )}
          <Link
            href={`/urunler/${categorySlug}`}
            className="ml-1 text-xs font-semibold text-accent transition-colors hover:text-accent-dark"
          >
            Tümünü Gör →
          </Link>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {visibleItems.map((r) => (
          <Link
            key={r.id}
            href={`/urunler/${categorySlug}/${r.slug}`}
            className="group overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm transition hover:border-gray-200 hover:shadow-md"
          >
            <div className="relative flex aspect-[4/3] items-center justify-center overflow-hidden bg-gray-50">
              {r.image_url ? (
                <Image
                  src={r.image_url}
                  alt={r.name}
                  fill
                  className="object-contain p-6 transition-transform duration-300 group-hover:scale-105"
                  sizes="(max-width: 1024px) 100vw, 33vw"
                  loading="lazy"
                />
              ) : (
                <span className="text-5xl opacity-20">⚗️</span>
              )}
            </div>
            <div className="border-t border-gray-100 p-4">
              <h3 className="line-clamp-2 text-sm font-bold text-navy-950 group-hover:text-accent transition-colors">
                {r.name}
              </h3>
            </div>
          </Link>
        ))}
      </div>

      {items.length > visibleCount && (
        <div className="mt-4 flex items-center justify-center gap-1.5">
          {Array.from({ length: maxStart + 1 }, (_, i) => (
            <button
              key={i}
              type="button"
              onClick={() => setStartIndex(i)}
              aria-label={`Sayfa ${i + 1}`}
              className={`h-2 rounded-full transition-all ${
                startIndex === i ? "w-6 bg-navy-950" : "w-2 bg-gray-300"
              }`}
            />
          ))}
        </div>
      )}
    </div>
  );
}
