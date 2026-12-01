import type { Localized, Media } from "./types";

// Portadas descargadas por scripts/optimize-media.py (VIDEO_THUMBS) en public/media/video/<id>.jpg.

export const youtubeUrl = (id: string) => `https://www.youtube.com/watch?v=${id}`;

export const youtubeCover = (id: string, alt: Localized): Media => ({
  src: `/media/video/${id}.jpg`,
  width: 1280,
  height: 720,
  alt,
  ratio: "16:9",
  kind: "video",
});
