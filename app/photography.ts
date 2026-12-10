export type Photograph = {
  id: string;
  src: string;
  alt: string;
  caption: string;
  width: number;
  height: number;
};

export const photographs: Photograph[] = [
  {
    id: "sunset",
    src: "/photography/sunset-on-the-water.webp",
    alt: "The setting sun casts a golden reflection across water as a small boat crosses.",
    caption: "Sunset on the water",
    width: 1600,
    height: 1200,
  },
  {
    id: "bougainvillea",
    src: "/photography/bougainvillea.webp",
    alt: "Pink bougainvillea hangs over a fence alongside a path.",
    caption: "Bougainvillea by the path",
    width: 1440,
    height: 1581,
  },
  {
    id: "mountain-valley",
    src: "/photography/mountain-valley.webp",
    alt: "Sunlit mountain slopes frame a wooded valley with distant peaks.",
    caption: "A valley in layers",
    width: 1080,
    height: 806,
  },
  {
    id: "pond",
    src: "/photography/pond-in-bloom-restored.webp",
    alt: "Pink water lilies rise above round lily pads and reflect in a pond.",
    caption: "Pond in bloom · AI-assisted restoration",
    width: 1268,
    height: 1241,
  },
  {
    id: "orange-blossoms",
    src: "/photography/warm-blooms.webp",
    alt: "A cluster of orange blossoms lit from above.",
    caption: "Orange blossoms",
    width: 1200,
    height: 1600,
  },
  {
    id: "waterfront",
    src: "/photography/harbour-reflections.webp",
    alt: "Pink evening clouds and waterfront lights reflected in still water.",
    caption: "Evening at the waterfront",
    width: 960,
    height: 1280,
  },
];
