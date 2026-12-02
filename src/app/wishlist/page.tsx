"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Inter, Montserrat } from "next/font/google";
import {
  ArrowRight,
  Heart,
  ShoppingBag,
  Star,
  Trash2,
  X,
} from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ProductMockup from "@/components/ProductMockup";
import { addToStoreCart } from "@/lib/store";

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

type WishlistProduct = {
  id: number;
  name: string;
  category: string;
  price: number;
  oldPrice: number;
  image: string;
  rating: number;
};

const initialProducts: WishlistProduct[] = [
  {
    id: 1,
    name: "Football Stadium Legends Metal Poster (A3)",
    category: "Metal Posters",
    price: 699,
    oldPrice: 999,
    image:
      "https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=700&q=85",
    rating: 4.9,
  },
  {
    id: 2,
    name: "F1 Circuit Telemetry XXL Desk Pad",
    category: "Desk Pad",
    price: 899,
    oldPrice: 1299,
    image:
      "https://images.unsplash.com/photo-1593640408182-31c70c8268f5?w=700&q=85",
    rating: 4.8,
  },
  {
    id: 3,
    name: "Autographed Football Signed Jersey Frame",
    category: "Signed Jersey Frame",
    price: 1499,
    oldPrice: 1999,
    image: "/products/signed-jersey-frame.jpg",
    rating: 4.9,
  },
  {
    id: 4,
    name: "Marvel & DC Superhero Metal Poster (A2)",
    category: "Metal Posters",
    price: 999,
    oldPrice: 1399,
    image:
      "https://images.unsplash.com/photo-1635805737707-575885ab0820?w=700&q=85",
    rating: 4.8,
  },
];

const head = `${montserrat.className} font-[family-name:var(--font-montserrat)]`;
const focus =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#78D94F]";
const revealCls =
  "translate-y-8 opacity-0 transition-all duration-700 motion-reduce:translate-y-0 motion-reduce:opacity-100 motion-reduce:transition-none data-[in=1]:translate-y-0 data-[in=1]:opacity-100";

export default function WishlistPage() {
  const [products, setProducts] = useState(initialProducts);
  const [cartMessage, setCartMessage] = useState("");
  const pageRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const root = pageRef.current;
    if (!root) return;
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            (e.target as HTMLElement).dataset.in = "1";
            io.unobserve(e.target);
          }
        }),
      { threshold: 0.1 }
    );
    root.querySelectorAll("[data-reveal]").forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [products.length]);

  const removeProduct = (id: number) => {
    setProducts((current) => current.filter((product) => product.id !== id));
  };

  const addToCart = (product: WishlistProduct) => {
    addToStoreCart(product, 1);
    setCartMessage(`${product.name} added to your cart.`);
  };

  return (
    <>
      <Header wishlistCount={products.length} />

      <main
        ref={pageRef}
        className={`${montserrat.variable} ${inter.variable} min-h-screen bg-[#F7F8F5] font-[family-name:var(--font-inter)]`}
      >
        {/* ================= HERO ================= */}
        <section className="relative overflow-hidden bg-[#17171B] px-5 py-12 text-center md:py-16">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/Hero-banners/wishlist-hero.jpg"
            alt=""
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center opacity-80"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#17171B]/55 via-[#17171B]/45 to-[#17171B]/75" />
          <div className="absolute -left-24 -top-24 h-80 w-80 rounded-full bg-[#78D94F]/15 blur-3xl" />
          <div className="absolute -bottom-32 -right-20 h-80 w-80 rounded-full bg-[#78D94F]/10 blur-3xl" />
          <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.035)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.035)_1px,transparent_1px)] bg-[size:56px_56px] [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]" />

          <div className="relative mx-auto max-w-3xl">
            <p
              data-reveal
              style={{ transitionDelay: "80ms" }}
              className={`${revealCls} flex items-center justify-center gap-3 text-xs font-bold uppercase tracking-[0.25em] text-[#78D94F]`}
            >
              <span className="h-0.5 w-8 bg-[#78D94F]" />
              Your Favourites
              <span className="h-0.5 w-8 bg-[#78D94F]" />
            </p>

            <h1
              data-reveal
              style={{ transitionDelay: "160ms" }}
              className={`${revealCls} ${head} mt-4 text-3xl font-semibold uppercase leading-[1.06] tracking-tight text-white sm:text-4xl lg:text-5xl`}
            >
              My <span className="text-[#78D94F]">Wishlist</span>
            </h1>

            <p
              data-reveal
              style={{ transitionDelay: "240ms" }}
              className={`${revealCls} mx-auto mt-4 max-w-xl text-sm leading-6 text-gray-300 sm:text-base sm:leading-7`}
            >
              Keep the designs you love in one place and come back to them
              whenever you are ready.
            </p>
          </div>
        </section>

        {/* ================= SAVED PRODUCTS ================= */}
        <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-10 lg:py-12">
          <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
            <div>
              <h2
                className={`${head} m-0 text-2xl font-semibold tracking-tight text-[#17171B] sm:text-3xl`}
              >
                Saved Products
              </h2>
              <p className="m-0 mt-1 text-sm text-gray-500">
                {products.length} {products.length === 1 ? "item" : "items"} saved
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              {products.length > 0 && (
                <button
                  type="button"
                  onClick={() => setProducts([])}
                  className={`inline-flex cursor-pointer items-center gap-2 rounded-full border border-gray-200 bg-white px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.1em] text-gray-600 transition hover:border-red-200 hover:bg-red-50 hover:text-red-600 ${focus}`}
                >
                  <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                  Clear All
                </button>
              )}

              <Link
                href="/shop"
                className={`group inline-flex items-center gap-2 rounded-full border border-[#17171B] px-6 py-2.5 text-xs font-semibold uppercase tracking-[0.1em] text-[#17171B] no-underline transition hover:bg-[#17171B] hover:text-white ${focus}`}
              >
                Continue Shopping
                <ArrowRight
                  className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Link>
            </div>
          </div>

          {cartMessage && (
            <div
              role="status"
              className="mb-6 flex items-center justify-between gap-4 rounded-2xl border border-[#78D94F]/40 bg-[#78D94F]/15 px-5 py-4 text-sm font-medium text-[#17171B]"
            >
              <span>{cartMessage}</span>
              <button
                type="button"
                onClick={() => setCartMessage("")}
                className="grid h-7 w-7 cursor-pointer place-items-center rounded-full border-0 bg-transparent text-[#17171B] transition hover:bg-black/10"
                aria-label="Dismiss message"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          )}

          {products.length > 0 ? (
            <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
              {products.map((product, index) => {
                const discount = Math.round(
                  ((product.oldPrice - product.price) / product.oldPrice) * 100
                );
                return (
                  <article
                    key={product.id}
                    data-reveal
                    style={{
                      transitionDelay: `${Math.min(index, 3) * 70}ms`,
                    }}
                    className={`${revealCls} group flex flex-col justify-between overflow-hidden rounded-2xl border border-gray-200/75 bg-white shadow-[0_2px_14px_rgba(23,23,27,0.04)] transition-all duration-500 hover:-translate-y-1 hover:border-[#17171B]/20 hover:shadow-[0_18px_40px_-12px_rgba(23,23,27,0.12)] sm:rounded-3xl`}
                  >
                    <div className="relative aspect-[4/4.2] overflow-hidden bg-[#F3F4F1]">
                      <Link
                        href={`/products/${product.id}`}
                        className="block h-full w-full"
                      >
                        <ProductMockup
                          src={product.image}
                          alt={product.name}
                          category={product.category}
                        />
                      </Link>

                      <span className="pointer-events-none absolute bottom-2.5 left-2.5 rounded-full bg-[#17171B]/80 px-2.5 py-0.5 text-[10px] font-medium tracking-wide text-white backdrop-blur-sm sm:bottom-3.5 sm:left-3.5">
                        {discount}% OFF
                      </span>

                      <button
                        type="button"
                        onClick={() => removeProduct(product.id)}
                        aria-label={`Remove ${product.name} from wishlist`}
                        className={`absolute right-2.5 top-2.5 grid h-8 w-8 cursor-pointer place-items-center rounded-full border-0 bg-white/90 text-red-500 shadow-sm backdrop-blur-md transition duration-300 hover:scale-110 hover:bg-red-500 hover:text-white sm:right-3.5 sm:top-3.5 sm:h-9 sm:w-9 ${focus}`}
                      >
                        <Heart className="h-4 w-4 fill-current" aria-hidden="true" />
                      </button>
                    </div>

                    <div className="flex flex-1 flex-col justify-between p-3.5 sm:p-5">
                      <div>
                        <div className="flex items-center justify-between gap-2">
                          <p className="m-0 truncate text-[10px] font-medium uppercase tracking-[0.12em] text-gray-400">
                            {product.category}
                          </p>
                          <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-amber-50/80 px-2 py-0.5 text-[11px] font-medium tabular-nums text-amber-700">
                            <Star
                              className="h-3 w-3 fill-amber-400 text-amber-400"
                              aria-hidden="true"
                            />
                            {product.rating}
                          </span>
                        </div>

                        <Link
                          href={`/products/${product.id}`}
                          className="no-underline"
                        >
                          <h3
                            className={`${head} m-0 mt-1.5 line-clamp-2 text-[13px] font-semibold leading-snug text-[#17171B] transition-colors duration-300 group-hover:text-emerald-700 sm:text-[15px]`}
                          >
                            {product.name}
                          </h3>
                        </Link>
                      </div>

                      <div className="mt-3.5 border-t border-gray-100 pt-3">
                        <div className="flex items-baseline gap-1.5 tabular-nums">
                          <span className="text-sm font-semibold text-[#17171B] sm:text-lg">
                            ₹{product.price}
                          </span>
                          <span className="text-[11px] font-normal text-gray-400 line-through sm:text-xs">
                            ₹{product.oldPrice}
                          </span>
                        </div>

                        <button
                          type="button"
                          onClick={() => addToCart(product)}
                          className={`mt-3 inline-flex w-full cursor-pointer items-center justify-center gap-1.5 rounded-full border-0 bg-[#17171B] px-4 py-2.5 text-[11px] font-semibold uppercase tracking-[0.08em] text-white transition-all duration-300 hover:bg-[#78D94F] hover:text-[#17171B] ${focus}`}
                        >
                          <ShoppingBag className="h-3.5 w-3.5" aria-hidden="true" />
                          Add to Cart
                        </button>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          ) : (
            <div className="rounded-3xl border border-gray-200 bg-white px-6 py-16 text-center shadow-[0_6px_20px_rgba(0,0,0,0.03)]">
              <div className="mx-auto grid h-20 w-20 place-items-center rounded-full bg-[#78D94F]/15 text-[#17171B]">
                <Heart className="h-8 w-8" strokeWidth={1.6} aria-hidden="true" />
              </div>
              <h2
                className={`${head} m-0 mt-6 text-2xl font-semibold tracking-tight text-[#17171B]`}
              >
                Your wishlist is empty
              </h2>
              <p className="mx-auto mt-3 max-w-md text-sm leading-6 text-gray-500">
                You have not saved any products yet. Explore our collections and
                save the designs you love.
              </p>
              <Link
                href="/shop"
                className={`group mt-7 inline-flex items-center gap-2 rounded-full bg-[#78D94F] px-8 py-3.5 text-xs font-semibold uppercase tracking-[0.12em] text-[#17171B] no-underline transition hover:bg-[#17171B] hover:text-white sm:text-sm ${focus}`}
              >
                EXPLORE PRODUCTS
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Link>
            </div>
          )}
        </section>
      </main>

      <Footer />
    </>
  );
}
