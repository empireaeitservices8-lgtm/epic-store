"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Inter, Montserrat } from "next/font/google";
import { useStorefrontData } from "@/lib/useStorefrontData";

/* Fonts: Montserrat for headings, Inter for body/UI */
const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-montserrat",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

const head = `${montserrat.className} font-[family-name:var(--font-montserrat)]`;

/* Cursor spotlight + subtle 3D tilt (no re-renders) */
function onCardMove(e: React.MouseEvent<HTMLAnchorElement>) {
  const el = e.currentTarget;
  const r = el.getBoundingClientRect();
  const px = (e.clientX - r.left) / r.width;
  const py = (e.clientY - r.top) / r.height;
  el.style.setProperty("--x", `${px * 100}%`);
  el.style.setProperty("--y", `${py * 100}%`);
  el.style.transform = `perspective(900px) rotateX(${(0.5 - py) * 5}deg) rotateY(${(px - 0.5) * 6}deg) translateY(-4px)`;
}
function onCardLeave(e: React.MouseEvent<HTMLAnchorElement>) {
  e.currentTarget.style.transform = "";
}

export default function CategorySection() {
  const { categories, products } = useStorefrontData();
  const [visible, setVisible] = useState(false);
  const gridRef = useRef<HTMLDivElement>(null);

  const countByCategory = products.reduce<Record<string, number>>((acc, p) => {
    const key = p.category.trim().toLowerCase();
    acc[key] = (acc[key] ?? 0) + 1;
    return acc;
  }, {});

  /* Reveal cards when they scroll into view */
  useEffect(() => {
    const el = gridRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          io.disconnect();
        }
      },
      { threshold: 0.1 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <section
      id="categories"
      className={`${montserrat.variable} ${inter.variable} w-full overflow-hidden bg-[#fafaf7] px-4 py-10 font-[family-name:var(--font-inter)] sm:px-8 sm:py-14 lg:px-16 lg:py-16`}
    >
      <div className="mx-auto max-w-7xl">
        {/* Section Heading */}
        <div className="mb-6 flex flex-col justify-between gap-4 sm:mb-8 sm:flex-row sm:items-end">
          <div>
            <p className="mb-2 flex items-center gap-3 text-xs font-bold uppercase tracking-[0.2em] text-green-700 sm:tracking-[0.25em]">
              <span className="h-0.5 w-8 bg-[#78D94F] sm:w-10" />
              Explore our collections
            </p>

            <h2
              className={`${head} text-2xl font-semibold leading-[1.06] tracking-tight text-[#17171B] sm:text-3xl lg:text-4xl`}
            >
              SHOP BY <span className="text-[#78D94F]">CATEGORY.</span>
            </h2>
          </div>

          <Link
            href="/categories"
            className="group inline-flex w-fit items-center gap-2.5 rounded-full border border-[#17171B]/15 bg-white px-5 py-2.5 text-[11px] font-bold tracking-[0.14em] text-[#17171B] no-underline transition duration-300 hover:border-[#17171B] hover:bg-[#17171B] hover:text-white"
          >
            VIEW ALL CATEGORIES
            <span className="text-base transition-transform duration-300 group-hover:translate-x-1.5">
              →
            </span>
          </Link>
        </div>

        {/* Modern Rounded Category Grid */}
        <div
          ref={gridRef}
          className="grid grid-cols-1 gap-5 sm:grid-cols-3 sm:gap-6 lg:gap-7"
        >
          {categories.map((c, i) => {
            const count = countByCategory[c.name.trim().toLowerCase()] ?? 0;
            return (
              <Link
                key={c.id}
                href={`/shop?category=${encodeURIComponent(c.slug || c.name)}`}
                onMouseMove={onCardMove}
                onMouseLeave={onCardLeave}
                style={{ transitionDelay: visible ? `${i * 80}ms` : "0ms" }}
                className={`group relative flex h-full flex-col items-center justify-between overflow-hidden rounded-[28px] border border-gray-200/80 bg-white p-6 text-center no-underline shadow-[0_8px_28px_rgba(23,23,27,0.04)] transition-[opacity,transform,box-shadow,border-color] duration-500 will-change-transform hover:border-[#78D94F]/60 hover:shadow-[0_24px_48px_-12px_rgba(23,23,27,0.14)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#78D94F] sm:p-7 ${
                  visible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
                }`}
              >
                {/* Subtle hover ambient glow */}
                <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_var(--x,50%)_var(--y,50%),rgba(120,217,79,0.12),transparent_55%)] opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

                {/* Top Meta Row */}
                <div className="relative z-10 flex w-full items-center justify-between">
                  <span className="text-[11px] font-bold tracking-[0.2em] text-gray-300 transition-colors duration-300 group-hover:text-[#78D94F]">
                    0{i + 1}
                  </span>
                  <span className="rounded-full border border-gray-200/90 bg-[#F7F8F5] px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.12em] text-gray-600 transition-colors duration-300 group-hover:border-[#78D94F]/40 group-hover:bg-[#78D94F]/15 group-hover:text-green-900">
                    {count > 0
                      ? `${ count } ${ count === 1 ? "Item" : "Items" } `
                      : "Curated"}
                  </span>
                </div>

                {/* Circular Category Image with Aesthetic Halo */}
                <div className="relative z-10 my-5 rounded-full bg-gradient-to-tr from-[#78D94F]/35 via-gray-200/70 to-transparent p-1.5 transition-all duration-500 group-hover:from-[#78D94F] group-hover:via-[#78D94F]/40 group-hover:to-transparent">
                  <div className="relative aspect-square w-40 overflow-hidden rounded-full bg-[#17171B] shadow-[0_14px_32px_rgba(23,23,27,0.14)] ring-2 ring-white sm:w-44 lg:w-48">
                    <div
                      className="absolute inset-0 bg-cover bg-center transition-transform duration-[900ms] ease-out group-hover:scale-110"
                      style={{ backgroundImage: `url("${c.image}")` }}
                    />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent transition-opacity duration-300 group-hover:opacity-0" />
                  </div>
                </div>

        {/* Details + Baseline-Aligned CTA */}
        <div className="relative z-10 flex w-full flex-1 flex-col items-center justify-between">
          <div className="flex flex-col items-center">
            <span className="rounded-full bg-[#78D94F]/15 px-3 py-0.5 text-[10px] font-bold uppercase tracking-[0.18em] text-green-800">
              Epic Collection
            </span>

            <h3
              className={`${head} m-0 mt-2.5 flex min-h-[3.25rem] items-center justify-center text-balance text-lg font-bold leading-snug text-[#17171B] transition-colors duration-300 group-hover:text-green-900 sm:text-[19px]`}
            >
              {c.name}
            </h3>

              <p className="m-0 mt-1.5 line-clamp-2 max-w-[260px] text-xs leading-relaxed text-gray-500">
                {c.description}
              </p>
            </div>

            <div className="mt-5 inline-flex w-full max-w-[190px] items-center justify-center gap-2 rounded-full border border-[#17171B]/12 bg-[#F7F8F5] px-4 py-2 text-[10px] font-bold uppercase tracking-[0.14em] text-[#17171B] transition duration-300 group-hover:border-[#17171B] group-hover:bg-[#17171B] group-hover:text-white">
              EXPLORE
                <span className="grid h-5 w-5 place-items-center rounded-full bg-[#78D94F] text-xs text-[#17171B] transition duration-300 group-hover:translate-x-1">
                  →
                </span>
            </div>
          </div>
        </Link>
        );
          })}
      </div>
    </div>
    </section >
  );
}