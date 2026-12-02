export const DEFAULT_CATEGORY_BACKGROUNDS: Record<string, string> = {
  "Metal Posters": "/backgrounds/metal-poster-wall-bg.jpg",
  "Desk Pad":
    "https://images.unsplash.com/photo-1593640408182-31c70c8268f5?w=1000&q=85",
  "Signed Jersey Frame":
    "https://images.unsplash.com/photo-1513694203232-719a280e022f?w=1000&q=85",
};

export function getDefaultCategoryBackground(category: string): string {
  return (
    DEFAULT_CATEGORY_BACKGROUNDS[category] ??
    DEFAULT_CATEGORY_BACKGROUNDS["Metal Posters"]
  );
}

