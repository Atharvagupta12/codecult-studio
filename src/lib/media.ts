import type { VideoSrc } from "@/data/services/types";

/**
 * Video hosting (Cloudinary). Videos are never stored in git.
 *
 * Cloud name: CodeCult's account (can be overridden with NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME).
 * Upload each reel in Cloudinary and put its public ID in the service data,
 * e.g. video: "COdecult.studio/CodeCult-Versatility-v3_1_pkinrz".
 *
 * To move to another host later, change only these two functions.
 */
const CLOUD = process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME || "dmmrkw5hk";

const isUrl = (src: string) => /^https?:\/\//.test(src);

/** Width-limited, auto-format, auto-quality video URL (720 for cards, 1080 for the hero). */
export function videoUrl(src: VideoSrc | undefined, width: number): string | undefined {
  if (!src) return undefined;
  if (isUrl(src)) return src;
  if (!CLOUD) return undefined;
  return `https://res.cloudinary.com/${CLOUD}/video/upload/f_auto,q_auto,w_${width},c_limit/${src}`;
}

/** A frame of the video as an image, `at` seconds in (or the explicit poster, if given). */
export function posterUrl(src: VideoSrc | undefined, width: number, poster?: string, at = 1): string | undefined {
  if (poster) return poster;
  if (!src || isUrl(src) || !CLOUD) return undefined;
  return `https://res.cloudinary.com/${CLOUD}/video/upload/so_${at},f_auto,q_auto,w_${width},c_limit/${src}.jpg`;
}
