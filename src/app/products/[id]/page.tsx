"use client";

import { Suspense, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { Inter, Montserrat } from "next/font/google";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  ChevronLeft,
  ChevronRight,
  Heart,
  Layers,
  PackageCheck,
  Plus,
  RotateCcw,
  ShieldCheck,
  ShoppingBag,
  Star,
  Truck,
} from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import LoadingImage from "@/components/LoadingImage";
import ProductMockup, {
  type MockupAngle,
  useCategoryBackgrounds,
} from "@/components/ProductMockup";
import { getDefaultCategoryBackground } from "@/lib/categoryBackgrounds";
import {
  addToStoreCart,
  toggleStoreWishlist,
  useStoreWishlist,
} from "@/lib/store";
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
const valueFont = `${inter.className} font-[family-name:var(--font-inter)] tabular-nums`;
const focus =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#78D94F]";

type ProductItem = {
  id: string;
  name: string;
  category: string;
  collection: string;
  price: number;
  oldPrice: number;
  rating: number;
  reviews: number;
  image: string;
  backgroundImage?: string;
  backgroundImage2?: string;
  backgroundImage3?: string;
  gallery?: string[];
  description: string;
  sku: string;
  material: string;
  finish: string;
  dimensions: string;
  availability: string;
  badge: string;
};

const METAL_SIZES = ["A4 (8.3 × 11.7 in)", "A3 (11.7 × 16.5 in)", "A2 (16.5 × 23.4 in)"];

function rupee(n: number) {
  return `₹${n.toLocaleString("en-IN")}`;
}

function toSlug(value: string) {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

function ProductDetailsContent() {
  const { products: dbProducts, loading } = useStorefrontData();
  const categoryBackgrounds = useCategoryBackgrounds();
  const params = useParams<{ id: string }>();
  const rawId = decodeURIComponent(params.id || "");
  const normalizedSlug = toSlug(rawId);

  const liveProductItems: ProductItem[] = dbProducts.map((item) => {
    const isMetal = item.category.toLowerCase().includes("metal");
    const isDesk = item.category.toLowerCase().includes("desk");
    return {
      id: String(item.id),
      name: item.name,
      category: item.category,
      collection: item.collection || "Featured",
      price: item.price,
      oldPrice: item.oldPrice,
      rating: item.rating,
      reviews: item.reviews,
      image: item.image,
      backgroundImage: item.backgroundImage,
      backgroundImage2: item.backgroundImage2,
      backgroundImage3: item.backgroundImage3,
      description:
        item.description ||
        `Crafted in our studio for statement spaces. Premium ${item.category.toLowerCase()} designed for crisp detail and lasting durability.`,
      sku: item.sku,
      material: isMetal
        ? "1.15mm Aircraft-Grade Aluminum Sheet"
        : isDesk
          ? "High-Density Micro-Weave Fabric & Natural Rubber"
          : "Solid Teakwood Shadow-Box & UV Acrylic",
      finish: isMetal
        ? "HD Glossy / Matte Sublimation Finish"
        : isDesk
          ? "Anti-Fray Stitched Edges"
          : "Museum-Grade Matte Gallery Frame",
      dimensions: isMetal
        ? "A4 (8.3×11.7 in) / A3 (11.7×16.5 in) / A2 (16.5×23.4 in)"
        : isDesk
          ? "XXL 900 × 400 × 4 mm"
          : "32 × 40 × 2.5 in",
      availability: item.stock > 0 ? "In Stock" : "Out of Stock",
      badge: item.badge || "",
    };
  });

  const activeCatalog = liveProductItems;
  const product = activeCatalog.find(
    (item) =>
      item.id === rawId ||
      toSlug(item.name) === normalizedSlug ||
      toSlug(item.sku) === normalizedSlug
  );
  const wishlist = useStoreWishlist();

  const [quantity, setQuantity] = useState(1);
  const [selectedSize, setSelectedSize] = useState(METAL_SIZES[1]);
  const [activeSlideIndex, setActiveSlideIndex] = useState(0);
  const [justAdded, setJustAdded] = useState(false);
  const [relatedAddedId, setRelatedAddedId] = useState<string | null>(null);

  if (loading) {
    return (
      <>
        <Header />
        <main className="min-h-[60vh] bg-[#F7F8F5] px-4 py-20 text-center text-sm text-gray-500">
          Loading product details...
        </main>
        <Footer />
      </>
    );
  }

  if (!product) {
    return (
      <>
        <Header />
        <main
          className={`${montserrat.variable} ${inter.variable} flex min-h-[70vh] flex-col items-center justify-center bg-[#F7F8F5] px-5 py-20 text-center font-[family-name:var(--font-inter)]`}
        >
          <span className="grid h-16 w-16 place-items-center rounded-2xl bg-[#17171B] text-[#78D94F]">
            <ShoppingBag className="h-7 w-7" />
          </span>
          <h1
            className={`${head} mt-6 text-3xl font-extrabold uppercase tracking-tight text-[#17171B] sm:text-4xl`}
          >
            Product Not Found
          </h1>
          <p className="mt-3 max-w-md text-sm leading-6 text-gray-500">
            The product you are looking for might have been moved or is no longer available.
          </p>
          <Link
            href="/shop"
            className={`mt-7 inline-flex items-center gap-2.5 rounded-full bg-[#17171B] px-8 py-4 text-xs font-bold uppercase tracking-[0.16em] text-white no-underline transition hover:bg-[#78D94F] hover:text-[#17171B] ${focus}`}
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Shop
          </Link>
        </main>
        <Footer />
      </>
    );
  }

  const numericId = Number(product.id);
  const isWishlisted = wishlist.includes(numericId);
  const isMetalPoster = product.category.toLowerCase().includes("metal poster");
  const isDeskPad = product.category.toLowerCase().includes("desk");

  const discount = Math.round(
    ((product.oldPrice - product.price) / product.oldPrice) * 100
  );

  const categoryDefaultBg =
    categoryBackgrounds[product.category] ||
    getDefaultCategoryBackground(product.category);
  const primaryBg = product.backgroundImage?.trim() || categoryDefaultBg;
  const secondaryBg = product.backgroundImage2?.trim() || primaryBg;
  const tertiaryBg = product.backgroundImage3?.trim() || primaryBg;

  const galleryViews: Array<{
    label: string;
    isWallMockup: boolean;
    backgroundUrl: string;
    backgroundClassName?: string;
    angle?: MockupAngle;
  }> = [
    {
      label: "Product Artwork",
      isWallMockup: false,
      backgroundUrl: "",
    },
    {
      label: isDeskPad ? "Desk Front View" : "Front View",
      isWallMockup: true,
      backgroundUrl: primaryBg,
      angle: "front",
    },
    {
      label: isDeskPad ? "Desk Left Angle" : "Left Angle",
      isWallMockup: true,
      backgroundUrl: secondaryBg,
      backgroundClassName:
        isDeskPad && !product.backgroundImage2?.trim()
          ? "grayscale contrast-[1.18] brightness-[0.62]"
          : undefined,
      angle: "left",
    },
    {
      label: isDeskPad ? "Desk Right Angle" : "Right Angle",
      isWallMockup: true,
      backgroundUrl: tertiaryBg,
      backgroundClassName:
        isDeskPad && !product.backgroundImage3?.trim()
          ? "brightness-[1.18] saturate-[0.72] contrast-[0.95]"
          : undefined,
      angle: "right",
    },
  ];

  const safeSlideIndex = activeSlideIndex % galleryViews.length;
  const activeView = galleryViews[safeSlideIndex];
  const posterScaleClass = !isMetalPoster
    ? "scale-100"
    : selectedSize.startsWith("A4")
      ? "scale-[0.82]"
      : selectedSize.startsWith("A2")
        ? "scale-[1.05]"
        : "scale-[0.93]";

  const handleAddToCart = () => {
    addToStoreCart(
      {
        id: numericId,
        name: product.name,
        category: product.category,
        price: product.price,
        oldPrice: product.oldPrice,
        image: product.image,
      },
      quantity
    );
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 2400);
  };

  const relatedProducts = activeCatalog
    .filter(
      (item) =>
        item.id !== product.id &&
        (item.collection === product.collection ||
          item.category === product.category)
    )
    .slice(0, 4);

  return (
    <>
      <Header />

      <main
        className={`${montserrat.variable} ${inter.variable} ${inter.className} min-h-screen bg-[#F7F8F5] pb-20 font-[family-name:var(--font-inter)] text-[#17171B] sm:pb-0`}
      >
        {/* ================= PRODUCT SHOWCASE ================= */}
        <section className="mx-auto max-w-7xl px-3.5 pb-6 pt-3 sm:px-6 sm:pb-8 sm:pt-4 lg:px-10 lg:py-5">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-3 sm:mb-4">
            <nav
              aria-label="Breadcrumb"
              className="flex flex-wrap items-center gap-1.5 text-[11px] font-medium uppercase tracking-[0.12em] text-gray-400 sm:gap-2 sm:text-xs"
            >
              <Link
                href="/"
                className={`text-gray-500 no-underline transition hover:text-[#17171B] ${focus}`}
              >
                Home
              </Link>
              <span>/</span>
              <Link
                href="/shop"
                className={`text-gray-500 no-underline transition hover:text-[#17171B] ${focus}`}
              >
                Shop
              </Link>
              <span>/</span>
              <Link
                href={`/shop?collection=${encodeURIComponent(product.collection)}`}
                className={`text-emerald-700 no-underline transition hover:underline ${focus}`}
              >
                {product.collection}
              </Link>
              <span className="hidden sm:inline">/</span>
              <span className="hidden line-clamp-1 text-[#17171B] sm:inline">
                {product.name}
              </span>
            </nav>

            <Link
              href="/shop"
              className={`hidden items-center gap-1.5 rounded-full border border-gray-200 bg-white px-4 py-2 text-xs font-semibold text-[#17171B] no-underline transition hover:border-[#17171B] sm:inline-flex ${focus}`}
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Back to Catalog
            </Link>
          </div>

          <div className="grid gap-5 sm:gap-6 lg:grid-cols-12 lg:items-start lg:gap-8">
            {/* Left: Gallery */}
            <div className="lg:col-span-5">
              <div className="lg:sticky lg:top-24">
                <div className="relative aspect-[4/3.6] overflow-hidden rounded-2xl border border-gray-200/80 bg-white shadow-[0_14px_35px_rgba(23,23,27,0.06)] sm:aspect-[4/4] sm:rounded-3xl lg:aspect-auto lg:h-[calc(100svh-255px)] lg:max-h-[440px] lg:min-h-[320px]">
                  {product.badge && (
                    <span
                      className={`${head} absolute left-3.5 top-3.5 z-10 rounded-full bg-[#78D94F] px-3 py-1 text-[10px] font-extrabold uppercase tracking-[0.14em] text-[#17171B] shadow-md sm:left-5 sm:top-5 sm:px-4 sm:py-1.5 sm:text-[11px]`}
                    >
                      {product.badge}
                    </span>
                  )}

                  <button
                    type="button"
                    onClick={() => toggleStoreWishlist(numericId)}
                    aria-label={
                      isWishlisted ? "Remove from wishlist" : "Add to wishlist"
                    }
                    className={`absolute right-3.5 top-3.5 z-10 grid h-10 w-10 cursor-pointer place-items-center rounded-full border transition duration-300 sm:right-5 sm:top-5 sm:h-11 sm:w-11 ${isWishlisted
                        ? "border-[#17171B] bg-[#17171B] text-[#78D94F]"
                        : "border-gray-200 bg-white/90 text-[#17171B] backdrop-blur-md hover:bg-[#17171B] hover:text-white"
                      } ${focus}`}
                  >
                    <Heart
                      className="h-4 w-4 sm:h-5 sm:w-5"
                      fill={isWishlisted ? "currentColor" : "none"}
                    />
                  </button>

                  {activeView.isWallMockup ? (
                    <ProductMockup
                      src={product.image}
                      alt={product.name}
                      category={product.category}
                      backgroundUrl={activeView.backgroundUrl}
                      backgroundClassName={activeView.backgroundClassName}
                      angle={activeView.angle}
                      posterScaleClass={posterScaleClass}
                    />
                  ) : (
                    <LoadingImage
                      src={product.image}
                      alt={product.name}
                      priority
                      className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
                    />
                  )}

                  {/* Active View Label */}
                  <span className="pointer-events-none absolute bottom-3 left-3.5 z-10 rounded-full bg-[#17171B]/75 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.12em] text-white backdrop-blur-md sm:bottom-4 sm:left-4">
                    {activeView.label}
                  </span>

                  {/* Gallery Prev / Next Arrows */}
                  <button
                    type="button"
                    aria-label="Previous wall view"
                    onClick={() =>
                      setActiveSlideIndex(
                        (prev) =>
                          (prev - 1 + galleryViews.length) % galleryViews.length
                      )
                    }
                    className={`absolute left-3 top-1/2 z-10 grid h-9 w-9 -translate-y-1/2 cursor-pointer place-items-center rounded-full border border-gray-200/80 bg-white/90 text-[#17171B] shadow-md backdrop-blur-md transition hover:scale-105 hover:bg-white sm:left-4 sm:h-10 sm:w-10 ${focus}`}
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>

                  <button
                    type="button"
                    aria-label="Next wall view"
                    onClick={() =>
                      setActiveSlideIndex(
                        (prev) => (prev + 1) % galleryViews.length
                      )
                    }
                    className={`absolute right-3 top-1/2 z-10 grid h-9 w-9 -translate-y-1/2 cursor-pointer place-items-center rounded-full border border-gray-200/80 bg-white/90 text-[#17171B] shadow-md backdrop-blur-md transition hover:scale-105 hover:bg-white sm:right-4 sm:h-10 sm:w-10 ${focus}`}
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>

                {/* Thumbnails: Normal Image + 3 Wall Background Views */}
                <div className="mt-2.5 grid grid-cols-4 gap-2 sm:mt-3 sm:gap-2.5">
                  {galleryViews.map((view, index) => {
                    const isActive = safeSlideIndex === index;
                    return (
                      <button
                        key={view.label}
                        type="button"
                        onClick={() => setActiveSlideIndex(index)}
                        aria-label={`View ${view.label}`}
                        className={`relative aspect-[4/3] cursor-pointer overflow-hidden rounded-xl border-2 bg-white transition duration-300 sm:rounded-2xl lg:aspect-auto lg:h-[70px] ${isActive
                            ? "border-[#78D94F] ring-2 ring-[#78D94F]/30"
                            : "border-gray-200/80 opacity-80 hover:border-gray-400 hover:opacity-100"
                          } ${focus}`}
                      >
                        {view.isWallMockup ? (
                          <ProductMockup
                            src={product.image}
                            alt={`${product.name} — ${view.label}`}
                            category={product.category}
                            backgroundUrl={view.backgroundUrl}
                            backgroundClassName={view.backgroundClassName}
                            angle={view.angle}
                          />
                        ) : (
                          <LoadingImage
                            src={product.image}
                            alt={`${product.name} — ${view.label}`}
                            className="h-full w-full object-cover"
                          />
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Right: Product Information Card */}
            <div className="lg:col-span-7">
              <div className="rounded-2xl border border-gray-200/80 bg-white p-4 shadow-[0_14px_35px_rgba(23,23,27,0.05)] sm:rounded-3xl sm:p-6 lg:p-6">
                {/* Collection & Category pills */}
                <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
                  <Link
                    href={`/shop?collection=${encodeURIComponent(product.collection)}`}
                    className="inline-flex items-center rounded-full bg-[#17171B] px-3 py-0.5 text-[10px] font-semibold uppercase tracking-[0.12em] text-[#78D94F] no-underline transition hover:bg-[#78D94F] hover:text-[#17171B] sm:px-3.5 sm:py-1 sm:text-[11px]"
                  >
                    {product.collection}
                  </Link>
                  <span className="rounded-full bg-[#F7F8F5] px-3 py-0.5 text-[10px] font-semibold uppercase tracking-[0.12em] text-gray-600 sm:px-3.5 sm:py-1 sm:text-[11px]">
                    {product.category}
                  </span>
                </div>

                {/* Title */}
                <h1
                  className={`${head} mt-2.5 text-xl font-semibold leading-[1.18] tracking-tight text-[#17171B] sm:mt-3 sm:text-2xl`}
                >
                  {product.name}
                </h1>

                {/* Rating & SKU row */}
                <div className="mt-2 flex flex-wrap items-center gap-2 border-b border-gray-100 pb-2.5 sm:gap-3">
                  <div className="inline-flex items-center gap-1 rounded-full bg-amber-50 px-2.5 py-0.5 text-xs font-semibold text-amber-700">
                    <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                    <span className={valueFont}>{product.rating}/5</span>
                  </div>
                  <span className={`${valueFont} text-xs font-medium text-gray-500`}>
                    ({product.reviews} reviews)
                  </span>
                  <span className="text-gray-300">•</span>
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700">
                    <span className="h-2 w-2 rounded-full bg-emerald-500" />
                    {product.availability}
                  </span>
                </div>

                {/* Price block */}
                <div className="mt-3 flex flex-wrap items-baseline gap-2.5 sm:gap-3">
                  <span
                    className={`${valueFont} text-2xl font-bold tracking-tight text-[#17171B] sm:text-3xl`}
                  >
                    {rupee(product.price)}
                  </span>
                  <span
                    className={`${valueFont} text-sm font-medium text-gray-400 line-through sm:text-base`}
                  >
                    {rupee(product.oldPrice)}
                  </span>
                  <span
                    className={`${valueFont} rounded-full bg-[#78D94F]/20 px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-[0.08em] text-[#17171B]`}
                  >
                    Save {discount}%
                  </span>
                  <span className="text-[11px] text-gray-500 sm:ml-auto">
                    Free shipping ₹999+
                  </span>
                </div>

                {/* Description */}
                <p className="mt-2.5 line-clamp-2 text-[13px] leading-relaxed text-gray-600 sm:text-sm">
                  {product.description}
                </p>

                {/* Size selector for Metal Posters */}
                {isMetalPoster && (
                  <div className="mt-3.5">
                    <div className="mb-1.5 flex items-center justify-between">
                      <span
                        className={`${head} text-[11px] font-semibold uppercase tracking-[0.12em] text-[#17171B]`}
                      >
                        Select Poster Size
                      </span>
                      <span className="text-[11px] font-medium text-gray-500">
                        Magnetic mount included
                      </span>
                    </div>
                    <div className="grid grid-cols-3 gap-2">
                      {METAL_SIZES.map((size) => {
                        const active = selectedSize === size;
                        const [shortLabel, dims] = size.split(" (");
                        return (
                          <button
                            key={size}
                            type="button"
                            onClick={() => setSelectedSize(size)}
                            className={`${valueFont} flex cursor-pointer flex-col items-center justify-center rounded-xl border px-2 py-1.5 text-center transition ${active
                                ? "border-[#17171B] bg-[#17171B] text-[#78D94F] shadow-sm"
                                : "border-gray-200 bg-[#F7F8F5] text-[#17171B] hover:border-[#17171B]"
                              } ${focus}`}
                          >
                            <span className="text-xs font-semibold sm:text-sm">
                              {shortLabel}
                            </span>
                            <span
                              className={`text-[10px] font-normal ${active ? "text-gray-300" : "text-gray-500"
                                }`}
                            >
                              ({dims}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* Specifications compact 2x2 grid */}
                <div className="mt-3.5 rounded-xl border border-gray-100 bg-[#F7F8F5] px-3.5 py-2.5">
                  <dl className="m-0 grid grid-cols-2 gap-x-4 gap-y-1.5 text-[11px] sm:text-xs">
                    <div>
                      <dt className="font-medium text-gray-400">SKU</dt>
                      <dd className={`${valueFont} m-0 font-semibold text-[#17171B]`}>
                        {product.sku}
                      </dd>
                    </div>
                    <div>
                      <dt className="font-medium text-gray-400">Dimensions</dt>
                      <dd className={`${valueFont} m-0 truncate font-semibold text-[#17171B]`}>
                        {isMetalPoster ? selectedSize : product.dimensions}
                      </dd>
                    </div>
                    <div>
                      <dt className="font-medium text-gray-400">Material</dt>
                      <dd className="m-0 truncate font-medium text-[#17171B]">
                        {product.material}
                      </dd>
                    </div>
                    <div>
                      <dt className="font-medium text-gray-400">Finish</dt>
                      <dd className="m-0 truncate font-medium text-[#17171B]">
                        {product.finish}
                      </dd>
                    </div>
                  </dl>
                </div>

                {/* Quantity + Actions */}
                <div className="mt-4 flex flex-row items-center gap-2.5">
                  {/* Quantity stepper */}
                  <div className="inline-flex h-11 w-28 shrink-0 items-center justify-between rounded-full border border-gray-300 bg-[#F7F8F5] px-1.5 sm:w-32">
                    <button
                      type="button"
                      onClick={() =>
                        setQuantity((current) => Math.max(1, current - 1))
                      }
                      aria-label="Decrease quantity"
                      className={`grid h-8 w-8 cursor-pointer place-items-center rounded-full border-0 bg-transparent text-base font-semibold text-[#17171B] transition hover:bg-white ${focus}`}
                    >
                      −
                    </button>

                    <span
                      className={`${valueFont} text-sm font-semibold text-[#17171B]`}
                    >
                      {quantity}
                    </span>

                    <button
                      type="button"
                      onClick={() => setQuantity((current) => current + 1)}
                      aria-label="Increase quantity"
                      className={`grid h-8 w-8 cursor-pointer place-items-center rounded-full border-0 bg-transparent text-base font-semibold text-[#17171B] transition hover:bg-white ${focus}`}
                    >
                      +
                    </button>
                  </div>

                  {/* Add to Cart */}
                  <button
                    type="button"
                    onClick={handleAddToCart}
                    className={`${head} inline-flex h-11 flex-1 cursor-pointer items-center justify-center gap-2 rounded-full border-0 px-5 text-xs font-semibold uppercase tracking-[0.12em] transition duration-300 ${justAdded
                        ? "bg-[#17171B] text-[#78D94F]"
                        : "bg-[#78D94F] text-[#17171B] hover:-translate-y-0.5 hover:bg-[#17171B] hover:text-white"
                      } ${focus}`}
                  >
                    {justAdded ? (
                      <>
                        <Check className="h-4 w-4 stroke-[2.6]" />
                        Added to Cart
                      </>
                    ) : (
                      <>
                        <ShoppingBag className="h-4 w-4 shrink-0" />
                        <span>Add to Cart</span>
                        <span className={`${valueFont} hidden sm:inline`}>
                          • {rupee(product.price * quantity)}
                        </span>
                      </>
                    )}
                  </button>
                </div>

                {/* Buy Now & Wishlist secondary actions */}
                <div className="mt-2.5 flex flex-row gap-2.5">
                  <Link
                    href="/cart"
                    onClick={handleAddToCart}
                    className={`${head} inline-flex h-10 flex-1 items-center justify-center gap-2 rounded-full border-2 border-[#17171B] bg-transparent px-5 text-xs font-semibold uppercase tracking-[0.12em] text-[#17171B] no-underline transition hover:bg-[#17171B] hover:text-white ${focus}`}
                  >
                    Buy It Now
                    <ArrowRight className="h-4 w-4" />
                  </Link>

                  <button
                    type="button"
                    onClick={() => toggleStoreWishlist(numericId)}
                    className={`inline-flex h-10 cursor-pointer items-center justify-center gap-2 rounded-full border px-4 text-xs font-semibold uppercase tracking-[0.1em] transition ${isWishlisted
                        ? "border-[#17171B] bg-[#17171B] text-[#78D94F]"
                        : "border-gray-200 bg-[#F7F8F5] text-[#17171B] hover:border-[#17171B]"
                      } ${focus}`}
                  >
                    <Heart
                      className="h-4 w-4"
                      fill={isWishlisted ? "currentColor" : "none"}
                    />
                    {isWishlisted ? "Saved" : "Wishlist"}
                  </button>
                </div>

                {/* Live Toast Message */}
                {justAdded && (
                  <div
                    role="status"
                    className="mt-3.5 flex items-center justify-between rounded-2xl border border-[#78D94F]/40 bg-[#78D94F]/15 px-3.5 py-2.5 text-xs font-semibold text-[#17171B] sm:mt-4 sm:px-4 sm:py-3"
                  >
                    <span className="flex items-center gap-2">
                      <Check className="h-4 w-4 shrink-0 text-emerald-700" />
                      <span>
                        <span className={valueFont}>{quantity}</span> item(s) added to cart.
                      </span>
                    </span>
                    <Link
                      href="/cart"
                      className="shrink-0 font-extrabold uppercase tracking-[0.12em] text-[#17171B] underline hover:text-emerald-800"
                    >
                      View Cart →
                    </Link>
                  </div>
                )}

                {/* Trust Highlights */}
                <div className="mt-5 grid grid-cols-2 gap-2.5 border-t border-gray-100 pt-5 sm:mt-7 sm:gap-3 sm:pt-6">
                  <div className="flex items-start gap-2.5 rounded-xl bg-[#F7F8F5] p-2.5 sm:gap-3 sm:rounded-2xl sm:p-3.5">
                    <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-[#17171B] text-[#78D94F] sm:h-9 sm:w-9 sm:rounded-xl">
                      <Truck className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                    </span>
                    <div>
                      <p
                        className={`${head} text-[11px] font-extrabold uppercase tracking-wider text-[#17171B] sm:text-xs`}
                      >
                        Fast Dispatch
                      </p>
                      <p className="mt-0.5 text-[10px] leading-snug text-gray-500 sm:text-[11px]">
                        Armored packaging
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-2.5 rounded-xl bg-[#F7F8F5] p-2.5 sm:gap-3 sm:rounded-2xl sm:p-3.5">
                    <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-[#17171B] text-[#78D94F] sm:h-9 sm:w-9 sm:rounded-xl">
                      <ShieldCheck className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                    </span>
                    <div>
                      <p
                        className={`${head} text-[11px] font-extrabold uppercase tracking-wider text-[#17171B] sm:text-xs`}
                      >
                        Premium Quality
                      </p>
                      <p className="mt-0.5 text-[10px] leading-snug text-gray-500 sm:text-[11px]">
                        Archival finish
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-2.5 rounded-xl bg-[#F7F8F5] p-2.5 sm:gap-3 sm:rounded-2xl sm:p-3.5">
                    <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-[#17171B] text-[#78D94F] sm:h-9 sm:w-9 sm:rounded-xl">
                      <RotateCcw className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                    </span>
                    <div>
                      <p
                        className={`${head} text-[11px] font-extrabold uppercase tracking-wider text-[#17171B] sm:text-xs`}
                      >
                        Easy Replacement
                      </p>
                      <p className="mt-0.5 text-[10px] leading-snug text-gray-500 sm:text-[11px]">
                        7-day protection
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-2.5 rounded-xl bg-[#F7F8F5] p-2.5 sm:gap-3 sm:rounded-2xl sm:p-3.5">
                    <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-[#17171B] text-[#78D94F] sm:h-9 sm:w-9 sm:rounded-xl">
                      <PackageCheck className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                    </span>
                    <div>
                      <p
                        className={`${head} text-[11px] font-extrabold uppercase tracking-wider text-[#17171B] sm:text-xs`}
                      >
                        Ready to Mount
                      </p>
                      <p className="mt-0.5 text-[10px] leading-snug text-gray-500 sm:text-[11px]">
                        No drilling needed
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ================= CRAFT & QUALITY STORY ================= */}
        <section className="border-y border-gray-200/80 bg-white">
          <div className="mx-auto grid max-w-7xl gap-5 px-4 py-8 sm:gap-8 sm:px-6 sm:py-12 md:grid-cols-3 lg:px-10 lg:py-14">
            <div className="md:col-span-2">
              <p className="flex items-center gap-2.5 text-[11px] font-bold uppercase tracking-[0.22em] text-[#78D94F] sm:text-xs sm:tracking-[0.24em]">
                <span className="h-0.5 w-6 bg-[#78D94F] sm:w-8" />
                Craftsmanship & Overview
              </p>
              <h2
                className={`${head} mt-2.5 text-xl font-extrabold uppercase tracking-tight text-[#17171B] sm:mt-3 sm:text-3xl`}
              >
                Built for Statement <span className="text-[#78D94F]">Spaces.</span>
              </h2>
              <p className="mt-3 max-w-2xl text-[13px] leading-6 text-gray-600 sm:mt-4 sm:text-[15px] sm:leading-7">
                {product.description} Every Epic Store creation is inspected for color accuracy, structural durability, and edge precision before leaving our studio so it arrives ready to transform your wall or desk immediately.
              </p>
            </div>

            <div className="rounded-2xl bg-[#17171B] p-4 text-white sm:rounded-3xl sm:p-6">
              <div className="flex items-center gap-3">
                <span className="grid h-9 w-9 place-items-center rounded-xl bg-[#78D94F] text-[#17171B] sm:h-10 sm:w-10 sm:rounded-2xl">
                  <Layers className="h-4 w-4 sm:h-5 sm:w-5" />
                </span>
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#78D94F] sm:text-[11px]">
                    Studio Guarantee
                  </p>
                  <h3 className={`${head} text-sm font-extrabold text-white sm:text-base`}>
                    What&apos;s in the Box
                  </h3>
                </div>
              </div>
              <ul className="mt-3.5 space-y-2 pl-0 text-xs text-gray-300 sm:mt-4 sm:space-y-2.5">
                <li className="flex items-center gap-2">
                  <Check className="h-4 w-4 shrink-0 text-[#78D94F]" />
                  1 × {product.name}
                </li>
                <li className="flex items-center gap-2">
                  <Check className="h-4 w-4 shrink-0 text-[#78D94F]" />
                  Protective foam-lined studio box
                </li>
                <li className="flex items-center gap-2">
                  <Check className="h-4 w-4 shrink-0 text-[#78D94F]" />
                  Mounting hardware / care guide included
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* ================= RELATED PRODUCTS ================= */}
        {relatedProducts.length > 0 && (
          <section className="mx-auto max-w-7xl px-3.5 py-8 sm:px-6 sm:py-12 lg:px-10 lg:py-14">
            <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <p className="flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.24em] text-[#78D94F]">
                  <span className="h-0.5 w-8 bg-[#78D94F]" />
                  You May Also Like
                </p>
                <h2
                  className={`${head} mt-2.5 text-2xl font-semibold uppercase tracking-tight text-[#17171B] sm:text-3xl`}
                >
                  Related <span className="text-[#78D94F]">Creations.</span>
                </h2>
              </div>

              <Link
                href={`/shop?collection=${encodeURIComponent(product.collection)}`}
                className={`${head} inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#17171B] no-underline transition hover:text-[#78D94F] ${focus}`}
              >
                Explore {product.collection}
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
              {relatedProducts.map((item) => {
                const itemDiscount = Math.round(
                  ((item.oldPrice - item.price) / item.oldPrice) * 100
                );
                const numericId = Number(item.id);
                const isLiked = Number.isFinite(numericId)
                  ? wishlist.includes(numericId)
                  : false;
                const isRelatedAdded = relatedAddedId === item.id;

                return (
                  <article
                    key={item.id}
                    className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-gray-200/75 bg-white shadow-[0_2px_14px_rgba(23,23,27,0.04)] transition-all duration-500 hover:-translate-y-1 hover:border-[#17171B]/20 hover:shadow-[0_18px_40px_-12px_rgba(23,23,27,0.12)] sm:rounded-3xl"
                  >
                    <div className="relative aspect-[4/4.2] overflow-hidden bg-[#F3F4F1]">
                      <Link
                        href={`/products/${item.id}`}
                        className="block h-full w-full"
                      >
                        <LoadingImage
                          src={item.image}
                          alt={item.name}
                          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                        />
                      </Link>

                      {item.badge && (
                        <span className="pointer-events-none absolute left-2.5 top-2.5 rounded-full bg-[#78D94F] px-2.5 py-1 text-[9px] font-semibold uppercase tracking-[0.1em] text-[#17171B] shadow-sm sm:left-3.5 sm:top-3.5 sm:px-3 sm:text-[10px]">
                          {item.badge}
                        </span>
                      )}

                      {itemDiscount > 0 && (
                        <span className="pointer-events-none absolute bottom-2.5 left-2.5 rounded-full bg-[#17171B]/80 px-2.5 py-0.5 text-[10px] font-medium tracking-wide text-white backdrop-blur-sm sm:bottom-3.5 sm:left-3.5">
                          {itemDiscount}% OFF
                        </span>
                      )}

                      <button
                        type="button"
                        aria-label={`${isLiked ? "Remove" : "Add"} ${item.name} ${isLiked ? "from" : "to"
                          } wishlist`}
                        aria-pressed={isLiked}
                        onClick={() => {
                          if (Number.isFinite(numericId)) {
                            toggleStoreWishlist(numericId);
                          }
                        }}
                        className={`absolute right-2.5 top-2.5 grid h-8 w-8 cursor-pointer place-items-center rounded-full border-0 shadow-sm backdrop-blur-md transition duration-300 hover:scale-110 sm:right-3.5 sm:top-3.5 sm:h-9 sm:w-9 ${focus} ${isLiked
                            ? "bg-[#78D94F] text-[#17171B]"
                            : "bg-white/90 text-[#17171B]"
                          }`}
                      >
                        <Heart
                          className={`h-4 w-4 ${isLiked ? "fill-current" : ""}`}
                          aria-hidden="true"
                        />
                      </button>
                    </div>

                    <div className="flex flex-1 flex-col justify-between p-3.5 sm:p-5">
                      <div>
                        <div className="flex items-center justify-between gap-2">
                          <p className="m-0 truncate text-[10px] font-medium uppercase tracking-[0.12em] text-gray-400">
                            {item.collection}
                          </p>
                          <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-amber-50/80 px-2 py-0.5 text-[11px] font-medium tabular-nums text-amber-700">
                            <Star
                              className="h-3 w-3 fill-amber-400 text-amber-400"
                              aria-hidden="true"
                            />
                            {item.rating}
                          </span>
                        </div>

                        <Link
                          href={`/products/${item.id}`}
                          className="no-underline"
                        >
                          <h3
                            className={`${head} m-0 mt-1.5 line-clamp-2 text-[13px] font-semibold leading-snug text-[#17171B] transition-colors duration-300 group-hover:text-emerald-700 sm:text-[15px]`}
                          >
                            {item.name}
                          </h3>
                        </Link>
                      </div>

                      <div className="mt-3.5 flex items-center justify-between gap-2 border-t border-gray-100 pt-3">
                        <div
                          className={`${valueFont} flex items-baseline gap-1.5 tabular-nums`}
                        >
                          <span className="text-sm font-semibold text-[#17171B] sm:text-lg">
                            {rupee(item.price)}
                          </span>
                          <span className="text-[11px] font-normal text-gray-400 line-through sm:text-xs">
                            {rupee(item.oldPrice)}
                          </span>
                        </div>

                        <button
                          type="button"
                          onClick={() => {
                            addToStoreCart(
                              {
                                id: Number.isFinite(numericId) ? numericId : 0,
                                name: item.name,
                                category: item.category,
                                price: item.price,
                                oldPrice: item.oldPrice,
                                image: item.image,
                              },
                              1
                            );
                            setRelatedAddedId(item.id);
                            setTimeout(() => {
                              setRelatedAddedId((curr) =>
                                curr === item.id ? null : curr
                              );
                            }, 1600);
                          }}
                          aria-label={`Add ${item.name} to cart`}
                          className={`inline-flex shrink-0 cursor-pointer items-center gap-1 rounded-full border-0 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.08em] transition-all duration-300 sm:px-3.5 sm:py-2 sm:text-[11px] ${focus} ${isRelatedAdded
                              ? "bg-[#78D94F] text-[#17171B]"
                              : "bg-[#17171B] text-white hover:bg-[#78D94F] hover:text-[#17171B]"
                            }`}
                        >
                          {isRelatedAdded ? (
                            <>
                              <Check className="h-3 w-3" aria-hidden="true" />
                              <span className="hidden sm:inline">Added</span>
                            </>
                          ) : (
                            <>
                              <Plus className="h-3 w-3" aria-hidden="true" />
                              <span>Add</span>
                            </>
                          )}
                        </button>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </section>
        )}
      </main>

      {/* Sticky Mobile Add-to-Cart Bar */}
      <div className="fixed inset-x-0 bottom-0 z-40 flex items-center justify-between gap-3 border-t border-gray-200 bg-white/95 px-4 py-2.5 backdrop-blur-md shadow-[0_-8px_24px_rgba(23,23,27,0.08)] sm:hidden">
        <div className="min-w-0">
          <p className="truncate text-[11px] font-semibold text-gray-500">
            {isMetalPoster ? selectedSize.split(" ")[0] : product.category}
          </p>
          <p className={`${valueFont} text-lg font-extrabold leading-tight text-[#17171B]`}>
            {rupee(product.price * quantity)}
          </p>
        </div>

        <button
          type="button"
          onClick={handleAddToCart}
          className={`${head} inline-flex h-11 shrink-0 cursor-pointer items-center justify-center gap-2 rounded-full border-0 px-6 text-xs font-extrabold uppercase tracking-[0.14em] transition ${justAdded
              ? "bg-[#17171B] text-[#78D94F]"
              : "bg-[#78D94F] text-[#17171B]"
            } ${focus}`}
        >
          {justAdded ? (
            <>
              <Check className="h-4 w-4 stroke-[2.5]" />
              Added
            </>
          ) : (
            <>
              <ShoppingBag className="h-4 w-4" />
              Add to Cart
            </>
          )}
        </button>
      </div>

      <Footer />
    </>
  );
}

export default function ProductDetailsPage() {
  return (
    <Suspense
      fallback={
        <>
          <Header />
          <main className="min-h-[60vh] bg-[#F7F8F5]" />
          <Footer />
        </>
      }
    >
      <ProductDetailsContent />
    </Suspense>
  );
}
