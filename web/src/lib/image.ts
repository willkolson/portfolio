import type { SanityImage } from './sanity';

const WIDTHS = [480, 800, 1200, 1600];

/** Attributes for a responsive <img>. Width and height reserve space, so images don't shift the layout. */
export function imageAttrs(image: SanityImage, sizes = '(min-width: 44rem) 41rem, 100vw') {
  const url = (w: number) => `${image.url}?w=${w}&fit=max&auto=format`;
  // SVGs scale on their own, and Sanity doesn't resize them
  const isSvg = image.url.endsWith('.svg');
  return {
    src: isSvg ? image.url : url(1200),
    srcset: isSvg ? undefined : WIDTHS.map((w) => `${url(w)} ${w}w`).join(', '),
    sizes: isSvg ? undefined : sizes,
    width: image.width,
    height: image.height,
    alt: image.alt ?? '',
  };
}
