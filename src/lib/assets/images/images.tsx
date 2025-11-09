// src/lib/assets/images.ts
export const IMAGES = {
  headphones: "/images/headphones.jpg",
  "headphones-pink": "/images/headphones-pink.png",
  "headphones-orange": "/images/headphones-orange.png",
  "headphones-green": "/images/headphones-green.png",
  "ceo-1": "/images/ceo-1.jpg",
  "ceo-2": "/images/ceo-2.jpg",
} as const;

export type ImageKey = keyof typeof IMAGES;
