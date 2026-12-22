/**
 * next/image loader for TMDB images: asks TMDB's own CDN for a ready-made size instead of
 * Vercel's image optimizer (each optimized variant is a billed "transformation").
 *
 * next/image still builds the responsive srcset from `sizes`; for each width it asks for, this
 * swaps the size segment of the URL (`/t/p/w500/abc.jpg`) for the smallest TMDB size that is at
 * least that wide. All the sizes below are served for posters, profiles and stills alike
 * (checked against image.tmdb.org). Anything that isn't a TMDB URL is returned unchanged.
 */
const TMDB = /^(https:\/\/image\.tmdb\.org\/t\/p\/)(?:w\d+|original)(\/.+)$/;
const WIDTHS = [92, 154, 185, 342, 500, 780, 1280] as const;

export function tmdbSize(width: number): string {
  return `w${WIDTHS.find((w) => w >= width) ?? WIDTHS[WIDTHS.length - 1]}`;
}

export default function tmdbImageLoader({ src, width }: { src: string; width: number; quality?: number }): string {
  const m = TMDB.exec(src);
  return m ? `${m[1]}${tmdbSize(width)}${m[2]}` : src;
}
