export type Photograph = {
  src: string;
  alt: string;
  aspectRatio: number;
};

export const photographs: Photograph[] = [
  {
    src: "/photography/sunset-on-the-water.webp",
    aspectRatio: 1600 / 1200,
    alt: "The setting sun casts a golden reflection across water as a small boat crosses.",
  },
  {
    src: "/photography/mountain-valley.webp",
    aspectRatio: 1080 / 806,
    alt: "Sunlit mountain slopes frame a wooded valley with distant peaks.",
  },
  {
    src: "/photography/lotus-pond.webp",
    aspectRatio: 1,
    alt: "Pink blooms and round lily pads on a quiet pond.",
  },
  {
    src: "/photography/warm-blooms.webp",
    aspectRatio: 1200 / 1600,
    alt: "A cluster of orange blossoms lit from above.",
  },
  {
    src: "/photography/harbour-reflections.webp",
    aspectRatio: 960 / 1280,
    alt: "Pink evening clouds and waterfront lights reflected in still water.",
  },
];
