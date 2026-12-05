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
  backgroundClassName?: string;
  posterScaleClass?: string;
  className?: string;
};

export default function ProductMockup({
  src,
  alt,
  category,
  backgroundUrl,
  backgroundClassName = "",
  posterScaleClass = "scale-100",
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
        className={`pointer-events-none absolute inset-0 h-full w-full object-cover brightness-[1.03] contrast-[1.04] ${backgroundClassName}`}
      />
      {/* Warm overhead gallery spotlight + subtle edge vignette */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_20%,rgba(255,250,238,0.18),transparent_60%),radial-gradient(circle_at_50%_50%,transparent_48%,rgba(10,12,16,0.24)_100%)]" />

      {/* Product Artwork Mounted on Category Background */}
      <div
        className={`relative flex h-full w-full justify-center px-3 ${isDeskPad ? "items-end pb-5 pt-16 sm:pb-7" : "items-center pb-7 pt-5"
          }`}
      >
        <div
          className={`relative overflow-hidden bg-white transition-transform duration-500 ease-out group-hover:scale-[1.03] ${posterScaleClass} ${isDeskPad
              ? "aspect-[16/8.2] w-[76%] rounded-lg border-2 border-[#17171B]/80 shadow-[0_14px_28px_rgba(0,0,0,0.58),0_3px_8px_rgba(0,0,0,0.35)] ring-1 ring-white/15"
              : isJerseyFrame
                ? "aspect-[4/5] w-[30%] rounded-[2px] border-[3px] border-[#141416] shadow-[0_24px_44px_-8px_rgba(0,0,0,0.48),0_8px_18px_-4px_rgba(0,0,0,0.28)] ring-1 ring-white/25"
                : "aspect-[4/5] w-[30%] rounded-[2px] border border-black/15 shadow-[0_24px_44px_-8px_rgba(0,0,0,0.44),0_8px_18px_-4px_rgba(0,0,0,0.24)] ring-1 ring-white/25"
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
