import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { clamp } from '../lib/utils';

const END_OFFSET = 0.05; // stay clear of the final frame, which some browsers can't seek to
const SETTLE = 0.002; // seconds; below this the smoothing loop stops
const SLOW_SEEK_MS = 300; // seeks slower than this count against the device

/**
 * Maps scroll progress through `containerRef` to `videoRef.currentTime`.
 *
 * - Scroll handler only computes a target time; a rAF loop eases toward it.
 * - All per-frame state lives in a plain object (no React re-renders while scrubbing).
 * - `onProgress(p)` is called on every scroll with 0–1 progress so callers can drive
 *   overlays by writing styles directly to the DOM.
 * - If seeking proves too slow (low-end mobile), falls back to a muted autoplay loop;
 *   progress callbacks keep working so the story text is unaffected.
 *
 * Returns status: 'loading' | 'ready' | 'error'.
 */
export function useScrollVideo({ containerRef, videoRef, onProgress }) {
  const [status, setStatus] = useState('loading');
  const onProgressRef = useRef(onProgress);
  useLayoutEffect(() => {
    onProgressRef.current = onProgress;
  });

  useEffect(() => {
    const container = containerRef.current;
    const video = videoRef.current;
    if (!container || !video) return;

    const s = {
      duration: 0, target: 0, smooth: 0, raf: 0,
      top: 0, range: 1, ease: 0.12,
      fallback: false, seekStartedAt: 0, seeks: 0, slowSeeks: 0,
    };

    // Cache section geometry; only re-measured on resize/orientation change.
    const measure = () => {
      s.top = container.getBoundingClientRect().top + window.scrollY;
      s.range = Math.max(container.offsetHeight - window.innerHeight, 1);
      s.ease = window.matchMedia('(max-width: 768px)').matches ? 0.18 : 0.12;
    };

    const seekTo = (t) => {
      s.seekStartedAt = performance.now();
      // fastSeek snaps to keyframes; our encode is all-keyframe, so it's exact and cheaper on big jumps.
      if (typeof video.fastSeek === 'function' && Math.abs(t - video.currentTime) > 0.5) video.fastSeek(t);
      else video.currentTime = t;
    };

    // Ease smoothed time toward target. Skip writes while a seek is in flight —
    // stacking seeks makes decoders fall behind. `onSeeked` catches up afterward.
    const tick = () => {
      const diff = s.target - s.smooth;
      if (Math.abs(diff) < SETTLE) {
        s.smooth = s.target;
        s.raf = 0;
      } else {
        s.smooth += diff * s.ease;
        s.raf = requestAnimationFrame(tick);
      }
      if (!video.seeking) seekTo(s.smooth);
    };

    const update = () => {
      const p = clamp((window.scrollY - s.top) / s.range);
      onProgressRef.current?.(p);
      if (!s.duration || s.fallback) return;
      s.target = p * Math.max(s.duration - END_OFFSET, 0);
      if (!s.raf) s.raf = requestAnimationFrame(tick);
    };

    const onResize = () => {
      measure();
      update();
    };

    const onMeta = () => {
      if (Number.isFinite(video.duration) && video.duration > 0) {
        s.duration = video.duration;
        update();
      }
    };

    const onReady = () => setStatus('ready');
    const onError = () => setStatus('error');

    const onSeeked = () => {
      if (s.fallback) return;
      s.seeks += 1;
      if (performance.now() - s.seekStartedAt > SLOW_SEEK_MS) s.slowSeeks += 1;
      if (s.seeks >= 8 && s.slowSeeks / s.seeks > 0.5) {
        s.fallback = true;
        cancelAnimationFrame(s.raf);
        s.raf = 0;
        video.loop = true;
        video.play().catch(() => {});
        return;
      }
      // Loop may have settled while this seek was running — apply the final position.
      if (!s.raf && Math.abs(video.currentTime - s.smooth) > 0.01) seekTo(s.smooth);
    };

    // iOS Safari won't paint seeked frames until the element has played once.
    const prime = () => {
      if (s.fallback || !video.paused) return;
      video.play().then(() => !s.fallback && video.pause()).catch(() => {});
    };

    // <source> failures fire on the source element, not the video.
    const lastSource = video.querySelector('source:last-of-type');

    measure();
    update();
    if (video.readyState >= 1) onMeta();
    if (video.readyState >= 2) onReady();

    video.addEventListener('loadedmetadata', onMeta);
    video.addEventListener('durationchange', onMeta);
    video.addEventListener('loadeddata', onReady);
    video.addEventListener('canplay', onReady);
    video.addEventListener('seeked', onSeeked);
    video.addEventListener('error', onError);
    lastSource?.addEventListener('error', onError);
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', onResize, { passive: true });
    window.addEventListener('orientationchange', onResize);
    window.addEventListener('touchstart', prime, { passive: true, once: true });

    return () => {
      cancelAnimationFrame(s.raf);
      video.removeEventListener('loadedmetadata', onMeta);
      video.removeEventListener('durationchange', onMeta);
      video.removeEventListener('loadeddata', onReady);
      video.removeEventListener('canplay', onReady);
      video.removeEventListener('seeked', onSeeked);
      video.removeEventListener('error', onError);
      lastSource?.removeEventListener('error', onError);
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', onResize);
      window.removeEventListener('orientationchange', onResize);
      window.removeEventListener('touchstart', prime);
    };
  }, [containerRef, videoRef]);

  return status;
}
