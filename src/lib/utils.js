export function clamp(value, min = 0, max = 1) {
  return Math.min(Math.max(value, min), max);
}

/** 0 → 1 as progress moves from start to end. Zero-length ranges act as a step. */
export function getRangeProgress(progress, start, end) {
  if (end <= start) return progress >= end ? 1 : 0;
  return clamp((progress - start) / (end - start));
}

/** Responsive WebP set for an image produced by the asset pipeline (800w + 1600w). */
export function imageSet(name) {
  const base = `/images/gallery/${name}`;
  return { src: `${base}-1600.webp`, srcSet: `${base}-800.webp 800w, ${base}-1600.webp 1600w` };
}
