"use client";

import { useEffect, useState } from "react";
import LoadingImage from "@/components/LoadingImage";
import {
  DEFAULT_CATEGORY_BACKGROUNDS,
  getDefaultCategoryBackground,
} from "@/lib/categoryBackgrounds";

let cachedBackgrounds: Record<string, string> | null = null;
let inflightPromise: Promise<Record<string, string>> | null = null;

function fetchCategoryBackgrounds(): Promise<Record<string, string>> {
  if (cachedBackgrounds) return Promise.resolve(cachedBackgrounds);
  if (inflightPromise) return inflightPromise;

  const request = fetch("/api/category-backgrounds", { cache: "no-store" })
    .then((r) => r.json())
    .then((data): Record<string, string> => {
      const next: Record<string, string> =
        data?.ok && data.backgrounds && typeof data.backgrounds === "object"
          ? { ...DEFAULT_CATEGORY_BACKGROUNDS, ...data.backgrounds }
          : { ...DEFAULT_CATEGORY_BACKGROUNDS };
      cachedBackgrounds = next;
      return next;
    })
    .catch((): Record<string, string> => {
      const fallback = { ...DEFAULT_CATEGORY_BACKGROUNDS };
      cachedBackgrounds = fallback;
      return fallback;
    })
    .finally(() => {
      inflightPromise = null;
    });

  inflightPromise = request;
  return request;
}

export function useCategoryBackgrounds(): Record<string, string> {
  const [backgrounds, setBackgrounds] = useState<Record<string, string>>(
    () => cachedBackgrounds ?? DEFAULT_CATEGORY_BACKGROUNDS
  );

  useEffect(() => {
    let mounted = true;
    fetchCategoryBackgrounds().then((bgMap) => {
      if (mounted) setBackgrounds(bgMap);
    });
    return () => {
      mounted = false;
    };
  }, []);

  return backgrounds;
}

type ProductMockupProps = {
  src: string;
  alt: string;
  category: string;
  backgroundUrl?: string;
  className?: string;
};

export default function ProductMockup({
  src,
  alt,
  category,
  backgroundUrl,
  className = "",
}: ProductMockupProps) {
  const backgrounds = useCategoryBackgrounds();
  const resolvedBackground =
    backgroundUrl?.trim() ||
    backgrounds[category] ||
    getDefaultCategoryBackground(category);

  const normalizedCategory = category.trim().toLowerCase();
  const isDeskPad = normalizedCategory.includes("desk");
  const isJerseyFrame = normalizedCategory.includes("jersey");

  return (
    <div
      className={`relative h-full w-full overflow-hidden bg-[#1D1F22] ${className}`}
    >
      {/* Category Default (or Custom Override) Background */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={resolvedBackground}
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover"
      />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,transparent_35%,rgba(0,0,0,0.22)_100%)]" />

      {/* Product Artwork Mounted on Category Background */}
      <div
        className={`relative flex h-full w-full items-center justify-center px-3 ${
          isDeskPad ? "pb-3 pt-10" : "pb-6 pt-3"
        }`}
      >
        <div
          className={`relative overflow-hidden bg-white transition-transform duration-700 ease-out group-hover:scale-[1.04] ${
            isDeskPad
              ? "aspect-[16/9] w-[78%] rounded-md border border-white/25 shadow-[0_14px_28px_rgba(0,0,0,0.55)]"
              : isJerseyFrame
                ? "aspect-[4/5] w-[54%] rounded-sm border-[4px] border-[#141416] shadow-[0_20px_38px_rgba(0,0,0,0.68)] ring-1 ring-white/15"
                : "aspect-[4/5] w-[52%] rounded-[3px] border-[2px] border-[#0E0F12] shadow-[0_18px_36px_rgba(0,0,0,0.65)] ring-1 ring-white/15"
          }`}
        >
          <LoadingImage
            src={src}
            alt={alt}
            className="h-full w-full object-cover"
          />
        </div>
      </div>
    </div>
  );
}
