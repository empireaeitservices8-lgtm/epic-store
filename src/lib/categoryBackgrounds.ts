export const DEFAULT_CATEGORY_BACKGROUNDS: Record<string, string> = {
  "Metal Posters": "/backgrounds/metal-posters-wide-wall.jpg",
  "Desk Pad": "/backgrounds/desk-pad-studio-bg.jpg",
  "Signed Jersey Frame": "/backgrounds/jersey-frame-wall-bg.jpg",
};

export function getDefaultCategoryBackground(category: string): string {
  return (
    DEFAULT_CATEGORY_BACKGROUNDS[category] ??
    DEFAULT_CATEGORY_BACKGROUNDS["Metal Posters"]
  );
}

