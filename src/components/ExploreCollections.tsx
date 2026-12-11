"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Inter, Montserrat } from "next/font/google";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import LoadingImage from "@/components/LoadingImage";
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
const focus =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#78D94F]";

export default function ExploreCollections() {
  const { collections, products } = useStorefrontData();
  const [visible, setVisible] = useState(false);
  const wrapRef = useRef<HTMLDivElement>(null);

  const countByCollection = products.reduce<Record<string, number>>((acc, p) => {
    const key = p.collection.trim().toLowerCase();
    acc[key] = (acc[key] ?? 0) + 1;
    return acc;
  }, {});

  /* Reveal on scroll */
  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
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
      id="collections"
      className={`${montserrat.variable} ${inter.variable} overflow-hidden bg-white px-4 py-12 font-[family-name:var(--font-inter)] sm:px-8 sm:py-16 lg:px-16 lg:py-20`}
    >
      <div className="mx-auto max-w-7xl">
        {/* Section Heading */}
        <div className="mb-8 flex flex-col justify-between gap-4 sm:mb-10 sm:flex-row sm:items-end">
          <div>
            <p className="mb-2 flex items-center gap-3 text-xs font-bold uppercase tracking-[0.2em] text-green-700 sm:mb-3 sm:tracking-[0.25em]">
              <span className="h-0.5 w-8 bg-[#78D94F] sm:w-10" />
              Curated for you
            </p>

            <h2
              className={`${head} text-2xl font-semibold leading-[1.06] tracking-tight text-[#17171B] sm:text-3xl lg:text-4xl`}
            >
              EXPLORE <span className="text-[#78D94F]">COLLECTIONS.</span>
            </h2>

            <p className="mt-2.5 max-w-xl text-sm leading-6 text-gray-500 sm:text-base">
              Discover carefully curated worlds designed to match your style,
              passion, and space.
            </p>
          </div>

          <Link
            href="/collections"
            className={`group inline-flex w-fit items-center gap-2 rounded-full border border-[#17171B]/15 bg-white px-5 py-2.5 text-[11px] font-bold tracking-[0.14em] text-[#17171B] no-underline transition duration-300 hover:border-[#17171B] hover:bg-[#17171B] hover:text-white ${focus}`}
          >
            VIEW ALL COLLECTIONS
            <ArrowRight
              className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1"
              aria-hidden="true"
            />
          </Link>
        </div>

        {/* Modern 4-Column Editorial Collection Grid */}
        <div
          ref={wrapRef}
          className="grid grid-cols-2 gap-3.5 sm:gap-5 lg:grid-cols-4 lg:gap-6"
        >
                {collections.map((c, i) => {
                  const count = countByCollection[c.name.trim().toLowerCase()] ?? 0;
                  return (
                    <Link
                      key={c.id}
                      href={`/shop?collection=${encodeURIComponent(c.name)}`}
                      aria-label={`${c.name}: ${c.description}`}
                      style={{ transitionDelay: visible ? `${i * 60}ms` : "0ms" }}
                      className={`group relative flex flex-col overflow-hidden rounded-[22px] bg-[#141418] shadow-[0_8px_28px_rgba(23,23,27,0.07)] ring-1 ring-inset ring-white/10 no-underline transition-all duration-500 hover:-translate-y-1.5 hover:shadow-[0_26px_52px_-14px_rgba(23,23,27,0.28)] hover:ring-[#78D94F]/55 sm:rounded-[28px] ${focus} ${visible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
                        }`}
                    >
                      {/* Full-bleed Visual Frame */}
                      <div className="relative aspect-[4/4.8] w-full overflow-hidden bg-[#1D1D22]">
                        <LoadingImage
                          src={c.image}
                          alt={c.name}
                          className="h-full w-full object-cover transition-transform duration-[900ms] ease-out group-hover:scale-110"
                        />

                        {/* Deep Multi-Stop Cinematic Scrim */}
                        <div className="absolute inset-0 bg-gradient-to-t from-[#0B0B0E] via-[#0B0B0E]/65 via-42% to-black/15 transition-opacity duration-500 group-hover:via-[#0B0B0E]/75" />

                        {/* Top Bar: Collection Tag + Action Arrow */}
                        <div className="absolute inset-x-3 top-3 flex items-center justify-between gap-2 sm:inset-x-4 sm:top-4">
                          <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-black/50 px-2.5 py-1 text-[9px] font-bold uppercase tracking-[0.14em] text-white/90 backdrop-blur-md sm:px-3 sm:text-[10px]">
                            <span className="h-1.5 w-1.5 rounded-full bg-[#78D94F]" />
                            {c.featured
                              ? "Featured"
                              : count > 0
                                ? `${count} ${count === 1 ? "Print" : "Prints"}`
                                : `0${i + 1}`}
                          </span>

                            <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full border border-white/20 bg-black/35 text-white backdrop-blur-md transition-all duration-300 group-hover:rotate-45 group-hover:border-[#78D94F] group-hover:bg-[#78D94F] group-hover:text-[#17171B] sm:h-9 sm:w-9">
                              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                            </span>
                          </div>

                          {/* Bottom Content */}
                          <div className="absolute inset-x-0 bottom-0 p-3.5 sm:p-5">
                            <h3
                              className={`${head} line-clamp-2 text-sm font-semibold leading-snug text-white transition-colors duration-300 group-hover:text-[#78D94F] sm:text-[17px]`}
                            >
                              {c.name}
                            </h3>

                            <p className="mt-1 line-clamp-2 text-[11px] leading-relaxed text-gray-300/90 sm:text-xs">
                              {c.description}
                            </p>

                            <div className="mt-3 flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.15em] text-white/80 transition-colors duration-300 group-hover:text-[#78D94F]">
                              <span className="h-px w-4 bg-white/40 transition-all duration-500 group-hover:w-8 group-hover:bg-[#78D94F]" />
                              Explore
                            </div>
                          </div>
                        </div>
            </Link>
          );
          })}
        </div>
      </div>
    </section>
  );
}
