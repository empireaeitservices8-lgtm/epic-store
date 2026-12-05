"use client";

import { useEffect, useState } from "react";

export type StorefrontProduct = {
  id: number;
  name: string;
  sku: string;
  category: string;
  collection: string;
  price: number;
  oldPrice: number;
  stock: number;
  badge: string;
  rating: number;
  reviews: number;
  description: string;
  image: string;
  backgroundImage: string;
  backgroundImage2?: string;
  backgroundImage3?: string;
};

export type StorefrontCategory = {
  id: number;
  name: string;
  slug: string;
  description: string;
  image: string;
  defaultBackground: string;
};

export type StorefrontCollection = {
  id: number;
  name: string;
  slug: string;
  description: string;
  image: string;
  featured: boolean;
};

export type StorefrontData = {
  products: StorefrontProduct[];
  categories: StorefrontCategory[];
  collections: StorefrontCollection[];
};

const emptyData: StorefrontData = {
  products: [],
  categories: [],
  collections: [],
};

let cachedData: StorefrontData | null = null;
let inflight: Promise<StorefrontData> | null = null;

export function fetchStorefrontData(force = false): Promise<StorefrontData> {
  if (!force && cachedData) return Promise.resolve(cachedData);
  if (!force && inflight) return inflight;

  const req = fetch("/api/storefront", { cache: "no-store" })
    .then((r) => r.json())
    .then((res) => {
      if (res?.ok) {
        const next: StorefrontData = {
          products: Array.isArray(res.products) ? res.products : [],
          categories: Array.isArray(res.categories) ? res.categories : [],
          collections: Array.isArray(res.collections) ? res.collections : [],
        };
        cachedData = next;
        return next;
      }
      return cachedData ?? emptyData;
    })
    .catch(() => cachedData ?? emptyData)
    .finally(() => {
      inflight = null;
    });

  inflight = req;
  return req;
}

export function useStorefrontData() {
  const [data, setData] = useState<StorefrontData>(() => cachedData ?? emptyData);
  const [loading, setLoading] = useState<boolean>(() => cachedData === null);

  useEffect(() => {
    let mounted = true;
    fetchStorefrontData(true).then((next) => {
      if (mounted) {
        setData(next);
        setLoading(false);
      }
    });
    return () => {
      mounted = false;
    };
  }, []);

  return { ...data, loading };
}

