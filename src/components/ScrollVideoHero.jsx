import { useRef } from 'react';
import { business } from '../data/business';
import { videoStages } from '../data/videoStages';
import { useScrollVideo } from '../hooks/useScrollVideo';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { getRangeProgress } from '../lib/utils';
import VideoStage, { StageContent, stageStyle } from './VideoStage';

const { video, hero } = business;
const stages = videoStages.map((s) =>
  s.hero ? { ...s, label: hero.label, heading: hero.heading, description: hero.description, primaryCta: hero.primaryCta, secondaryCta: hero.secondaryCta } : s,
);
const END_FADE_START = 0.88; // last ~12% of the section blends the video into the page
const posVars = { '--pos-d': video.desktopObjectPosition, '--pos-m': video.mobileObjectPosition };

function Poster({ className = '' }) {
  return (
    <picture className={`absolute inset-0 ${className}`}>
      <source media="(max-width: 768px)" srcSet={video.mobilePoster} />
      <img src={video.poster} alt="" fetchPriority="high" className="h-full w-full object-cover object-(--pos-m) md:object-(--pos-d)" />
    </picture>
  );
}

function ScrubHero() {
  const containerRef = useRef(null);
  const stickyRef = useRef(null);
  const videoRef = useRef(null);
  const stageRefs = useRef([]);

  const status = useScrollVideo({
    containerRef,
    videoRef,
    onProgress: (p) => {
      const sticky = stickyRef.current;
      if (!sticky) return;
      sticky.style.setProperty('--p', p);
      sticky.style.setProperty('--end', getRangeProgress(p, END_FADE_START, 1));
      const intensity = window.innerWidth < 768 ? 0.5 : 1;
      stages.forEach((stage, i) => {
        const el = stageRefs.current[i];
        if (el) Object.assign(el.style, stageStyle(stage, p, intensity));
      });
    },
  });

  return (
    <section ref={containerRef} id="top" aria-label="Introduction" className="relative h-[300vh] md:h-[380vh] lg:h-[450vh]">
      <div ref={stickyRef} style={{ '--p': 0, '--end': 0, ...posVars }} className="sticky top-0 h-svh overflow-hidden bg-ink">
        <video
          ref={videoRef}
          muted
          playsInline
          preload="auto"
          disablePictureInPicture
          poster={video.poster}
          aria-label={video.description}
          className="absolute inset-0 h-full w-full object-cover object-(--pos-m) md:object-(--pos-d)"
          style={{ opacity: 'calc(1 - var(--end) * 0.3)' }}
        >
          <source src={video.webm} type="video/webm" />
          <source src={video.mp4} type="video/mp4" />
        </video>

        {/* Responsive poster sits above the video until a stable frame is decoded; stays if loading fails. */}
        <Poster className={`transition-opacity duration-700 ${status === 'ready' ? 'pointer-events-none opacity-0' : 'opacity-100'}`} />

        <div aria-hidden="true" className="absolute inset-0 bg-ink/15" />
        <div aria-hidden="true" className="absolute inset-x-0 top-0 h-40 bg-linear-to-b from-ink/60 to-transparent" />
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-3/5 bg-linear-to-t from-ink via-ink/40 to-transparent"
          style={{ opacity: 'calc(0.35 + var(--end) * 0.65)' }}
        />

        {stages.map((stage, i) => (
          <VideoStage key={stage.id} ref={(el) => (stageRefs.current[i] = el)} stage={stage} style={stageStyle(stage, 0)} />
        ))}

        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-7 flex flex-col items-center gap-3 text-[0.7rem] font-semibold uppercase tracking-[0.25em] text-sand/80"
          style={{ opacity: 'calc(1 - var(--p) * 14)' }}
        >
          {hero.scrollIndicator}
          <span className="h-10 w-px animate-pulse bg-linear-to-b from-sand to-transparent" />
        </div>

        <div aria-hidden="true" className="absolute right-6 top-1/2 hidden h-32 w-px -translate-y-1/2 bg-sand/15 md:block">
          <div className="h-full w-full origin-top bg-brass" style={{ transform: 'scaleY(var(--p))' }} />
        </div>

        {status === 'loading' && (
          <p role="status" className="absolute bottom-7 right-6 flex items-center gap-2 text-xs tracking-wide text-sand/70">
            <span className="size-1.5 animate-ping rounded-full bg-brass" />
            Loading walkthrough
          </p>
        )}
      </div>
    </section>
  );
}

/** Reduced-motion: no scrubbing. Poster frame + hero, then every story stage as static content. */
function StaticHero() {
  return (
    <section id="top" aria-label="Introduction">
      <div className="relative h-svh min-h-[560px] overflow-hidden" style={posVars}>
        <Poster />
        <div aria-hidden="true" className="absolute inset-x-0 top-0 h-40 bg-linear-to-b from-ink/60 to-transparent" />
        <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-1/3 bg-linear-to-t from-ink to-transparent" />
        <VideoStage stage={stages[0]} />
      </div>
      <div className="shell grid gap-12 pb-32 pt-12 md:grid-cols-2">
        {stages.slice(1).map((stage) => (
          <article key={stage.id}>
            <StageContent stage={{ ...stage, position: 'left' }} />
          </article>
        ))}
      </div>
    </section>
  );
}

export default function ScrollVideoHero() {
  return useReducedMotion() ? <StaticHero /> : <ScrubHero />;
}
