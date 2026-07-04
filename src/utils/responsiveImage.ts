export const cardImageSizes =
  '(max-width: 480px) calc(100vw - 2rem), (max-width: 768px) calc(100vw - 3rem), (max-width: 1200px) calc((100vw - 6rem) / 3), 340px';

export function getJpegSrcSet(src: string) {
  if (!src.endsWith('.jpg')) {
    return undefined;
  }

  const base = src.slice(0, -4);
  return `${base}-512.jpg 512w, ${base}-768.jpg 768w, ${src} 1024w`;
}
