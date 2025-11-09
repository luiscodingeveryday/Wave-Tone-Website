// src/lib/assets/videos.ts
export const VIDEOS = {
  headphones: '/videos/headphones.mp4',
} as const;

export type VideoKey = keyof typeof VIDEOS;
