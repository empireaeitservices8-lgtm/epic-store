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

export type MockupAngle = "front" | "left" | "right";

type ProductMockupProps = {
  src: string;
  alt: string;
  category: string;
  backgroundUrl?: string;
  backgroundClassName?: string;
  angle?: MockupAngle;
  posterScaleClass?: string;
  className?: string;
};

export default function ProductMockup({
  src,
  alt,
  category,
  backgroundUrl,
  backgroundClassName = "",
  angle = "front",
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

  const sceneTransform =
    angle === "left"
      ? isDeskPad
        ? "perspective(950px) rotateX(8deg) rotateY(10deg) scale(1.2)"
        : "perspective(1050px) rotateY(11deg) scale(1.16)"
      : angle === "right"
        ? isDeskPad
          ? "perspective(950px) rotateX(10deg) rotateY(-11deg) scale(1.24)"
          : "perspective(1050px) rotateY(-11deg) scale(1.18)"
        : undefined;

  const bgPositionClass =
    angle === "left"
      ? isDeskPad
        ? "object-[25%_55%]"
        : "object-[32%_50%]"
      : angle === "right"
        ? isDeskPad
          ? "object-[78%_60%]"
          : "object-[68%_50%]"
        : "object-center";

  const angledShadowClass =
    angle === "left"
      ? isDeskPad
        ? "shadow-[14px_18px_32px_rgba(0,0,0,0.62),0_4px_10px_rgba(0,0,0,0.38)]"
        : "shadow-[18px_24px_44px_-6px_rgba(0,0,0,0.52),6px_8px_16px_-4px_rgba(0,0,0,0.32)]"
      : angle === "right"
        ? isDeskPad
          ? "shadow-[-14px_18px_32px_rgba(0,0,0,0.62),0_4px_10px_rgba(0,0,0,0.38)]"
          : "shadow-[-18px_24px_44px_-6px_rgba(0,0,0,0.52),-6px_8px_16px_-4px_rgba(0,0,0,0.32)]"
        : isDeskPad
          ? "shadow-[0_14px_28px_rgba(0,0,0,0.58),0_3px_8px_rgba(0,0,0,0.35)]"
          : isJerseyFrame
            ? "shadow-[0_24px_44px_-8px_rgba(0,0,0,0.48),0_8px_18px_-4px_rgba(0,0,0,0.28)]"
            : "shadow-[0_24px_44px_-8px_rgba(0,0,0,0.44),0_8px_18px_-4px_rgba(0,0,0,0.24)]";

  return (
    <div
      className={`relative h-full w-full overflow-hidden bg-[#1D1F22] ${className}`}
    >
      <div
        className="relative h-full w-full transition-transform duration-500 ease-out"
        style={sceneTransform ? { transform: sceneTransform } : undefined}
      >
        {/* Category Default (or Custom Override) Background */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={resolvedBackground}
          alt=""
          aria-hidden="true"
          className={`pointer-events-none absolute inset-0 h-full w-full object-cover brightness-[1.03] contrast-[1.04] ${bgPositionClass} ${backgroundClassName}`}
        />
        {/* Warm overhead gallery spotlight + subtle edge vignette */}
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_20%,rgba(255,250,238,0.18),transparent_60%),radial-gradient(circle_at_50%_50%,transparent_48%,rgba(10,12,16,0.24)_100%)]" />

        {/* Product Artwork Mounted on Category Background */}
        <div
          className={`relative flex h-full w-full justify-center px-3 ${isDeskPad ? "items-end pb-4 pt-16 sm:pb-6" : "items-center pb-7 pt-5"
            }`}
        >
          {isDeskPad ? (
            <div
              style={{ transform: "perspective(680px) rotateX(26deg)" }}
              className={`relative aspect-[16/7.6] w-[82%] rounded-[10px] border-b-[5px] border-b-[#090A0C] bg-[#141518] p-[3px] transition-transform duration-500 ease-out group-hover:scale-[1.03] ${posterScaleClass} ${angledShadowClass} ring-1 ring-white/15`}
            >
              <div className="relative h-full w-full overflow-hidden rounded-[7px] border border-dashed border-white/20 bg-[#141518]">
                <LoadingImage
                  src={src}
                  alt={alt}
                  className="h-full w-full object-cover"
                />
                {/* Micro-weave fabric sheen & desk lighting */}
                <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(125deg,rgba(255,255,255,0.14)_0%,transparent_44%,rgba(0,0,0,0.18)_100%)]" />
              </div>
            </div>
          ) : (
            <div
              className={`relative overflow-hidden bg-white transition-transform duration-500 ease-out group-hover:scale-[1.03] ${posterScaleClass} ${angledShadowClass} ${isJerseyFrame
                  ? "aspect-[4/5] w-[30%] rounded-[2px] border-[3px] border-[#141416] ring-1 ring-white/25"
                  : "aspect-[4/5] w-[30%] rounded-[2px] border border-black/15 ring-1 ring-white/25"
                }`}
            >
              <LoadingImage
                src={src}
                alt={alt}
                className="h-full w-full object-cover"
              />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

type ProductCardMediaProps = {
  src: string;
  alt: string;
  category: string;
  backgroundUrl?: string;
  hoverAngle?: MockupAngle;
  className?: string;
};

/** Shows the product artwork by default and crossfades to the angled room/desk mockup on card hover. */
export function ProductCardMedia({
  src,
  alt,
  category,
  backgroundUrl,
  hoverAngle = "right",
  className = "h-full w-full",
}: ProductCardMediaProps) {
  return (
    <div className={`relative overflow-hidden ${className}`}>
      <LoadingImage
        src={src}
        alt={alt}
        className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
      />
      <div className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 ease-out group-hover:opacity-100">
        <ProductMockup
          src={src}
          alt={alt}
          category={category}
          backgroundUrl={backgroundUrl}
          angle={hoverAngle}
        />
      </div>
    </div>
  );
}
