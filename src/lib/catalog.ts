export type CatalogProduct = {
  id: number;
  name: string;
  category: string;
  collection: string;
  price: number;
  oldPrice: number;
  rating: number;
  reviews: number;
  badge: string;
  image: string;
};

export const CATALOG_PRODUCTS: CatalogProduct[] = [
  {
    id: 1,
    name: "Football Stadium Legends Metal Poster (A3)",
    category: "Metal Posters",
    collection: "Football",
    price: 699,
    oldPrice: 999,
    rating: 4.9,
    reviews: 142,
    badge: "BESTSELLER",
    image:
      "https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=700&q=85",
  },
  {
    id: 2,
    name: "F1 Circuit Telemetry XXL Desk Pad",
    category: "Desk Pad",
    collection: "Cars, Bike & F1",
    price: 899,
    oldPrice: 1299,
    rating: 4.8,
    reviews: 98,
    badge: "NEW",
    image:
      "https://images.unsplash.com/photo-1593640408182-31c70c8268f5?w=700&q=85",
  },
  {
    id: 3,
    name: "Autographed Football Signed Jersey Frame",
    category: "Signed Jersey Frame",
    collection: "Football",
    price: 1499,
    oldPrice: 1999,
    rating: 4.9,
    reviews: 164,
    badge: "POPULAR",
    image: "/products/signed-jersey-frame.jpg",
  },
  {
    id: 4,
    name: "Marvel & DC Superhero Metal Poster (A2)",
    category: "Metal Posters",
    collection: "Movie, Series & Characters (DC, Marvel)",
    price: 999,
    oldPrice: 1399,
    rating: 4.8,
    reviews: 112,
    badge: "TRENDING",
    image:
      "https://images.unsplash.com/photo-1635805737707-575885ab0820?w=700&q=85",
  },
  {
    id: 5,
    name: "Anime Shonen Neon Metal Poster (A4)",
    category: "Metal Posters",
    collection: "Anime",
    price: 499,
    oldPrice: 799,
    rating: 4.9,
    reviews: 136,
    badge: "BESTSELLER",
    image:
      "https://images.unsplash.com/photo-1578632767115-351597cf2477?w=700&q=85",
  },
  {
    id: 6,
    name: "Pro Gaming & Characters Micro-Weave Desk Pad",
    category: "Desk Pad",
    collection: "Games and Characters",
    price: 949,
    oldPrice: 1349,
    rating: 4.8,
    reviews: 108,
    badge: "NEW",
    image:
      "https://images.unsplash.com/photo-1542751371-adc38448a05e?w=700&q=85",
  },
  {
    id: 7,
    name: "World Cricket Icon Signed Jersey Frame",
    category: "Signed Jersey Frame",
    collection: "Cricket",
    price: 1499,
    oldPrice: 2199,
    rating: 4.9,
    reviews: 84,
    badge: "POPULAR",
    image:
      "https://images.unsplash.com/photo-1531415074968-036ba1b575da?w=700&q=85",
  },
  {
    id: 8,
    name: "Gym & Motivation Mindset Metal Poster (A3)",
    category: "Metal Posters",
    collection: "Gym and Motivation",
    price: 649,
    oldPrice: 949,
    rating: 4.8,
    reviews: 93,
    badge: "SALE",
    image:
      "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=700&q=85",
  },
  {
    id: 9,
    name: "Lady Boss Executive Statement Metal Poster (A3)",
    category: "Metal Posters",
    collection: "Lady Boss",
    price: 699,
    oldPrice: 999,
    rating: 4.9,
    reviews: 78,
    badge: "NEW",
    image:
      "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=700&q=85",
  },
  {
    id: 10,
    name: "Championship Cricket Victory Metal Poster (A2)",
    category: "Metal Posters",
    collection: "Cricket",
    price: 899,
    oldPrice: 1299,
    rating: 4.8,
    reviews: 65,
    badge: "TRENDING",
    image:
      "https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?w=700&q=85",
  },
  {
    id: 11,
    name: "Superhero Multiverse Gaming Desk Pad",
    category: "Desk Pad",
    collection: "Movie, Series & Characters (DC, Marvel)",
    price: 899,
    oldPrice: 1249,
    rating: 4.7,
    reviews: 59,
    badge: "",
    image:
      "https://images.unsplash.com/photo-1612036782180-6f0b6cd846fe?w=700&q=85",
  },
  {
    id: 12,
    name: "Anime Cyberpunk Wide Desk Pad",
    category: "Desk Pad",
    collection: "Anime",
    price: 849,
    oldPrice: 1199,
    rating: 4.9,
    reviews: 118,
    badge: "POPULAR",
    image:
      "https://images.unsplash.com/photo-1563089145-599997674d42?w=700&q=85",
  },
  {
    id: 13,
    name: "Supercar GT Carbon Metal Poster (A2)",
    category: "Metal Posters",
    collection: "Cars, Bike & F1",
    price: 949,
    oldPrice: 1349,
    rating: 4.9,
    reviews: 104,
    badge: "BESTSELLER",
    image:
      "https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?w=700&q=85",
  },
  {
    id: 14,
    name: "Next-Gen Open World Character Metal Poster (A3)",
    category: "Metal Posters",
    collection: "Games and Characters",
    price: 699,
    oldPrice: 999,
    rating: 4.8,
    reviews: 87,
    badge: "NEW",
    image:
      "https://images.unsplash.com/photo-1511512578047-dfb367046420?w=700&q=85",
  },
  {
    id: 15,
    name: "Lady Boss Workspace Edition Desk Pad",
    category: "Desk Pad",
    collection: "Lady Boss",
    price: 849,
    oldPrice: 1199,
    rating: 4.8,
    reviews: 62,
    badge: "POPULAR",
    image:
      "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=700&q=85",
  },
  {
    id: 16,
    name: "Relentless Hustle Gym Metal Poster (A2)",
    category: "Metal Posters",
    collection: "Gym and Motivation",
    price: 899,
    oldPrice: 1299,
    rating: 4.9,
    reviews: 115,
    badge: "BESTSELLER",
    image:
      "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=700&q=85",
  },
];

