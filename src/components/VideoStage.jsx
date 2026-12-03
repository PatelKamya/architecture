import { getRangeProgress } from '../lib/utils';

/** Visual state for a stage at scroll progress p. Applied directly to DOM style (no re-render). */
export function stageStyle(stage, p, intensity = 1) {
  const fadeIn = getRangeProgress(p, stage.start, stage.peakStart);
  const fadeOut = stage.end > stage.peakEnd ? getRangeProgress(p, stage.peakEnd, stage.end) : 0;
  const v = fadeIn * (1 - fadeOut);
  const y = ((1 - fadeIn) * 28 - fadeOut * 28) * intensity;
  return {
    opacity: v,
    transform: `translate3d(0, ${y.toFixed(2)}px, 0) scale(${(0.97 + 0.03 * v).toFixed(4)})`,
    filter: v > 0.99 ? 'none' : `blur(${((1 - v) * 8 * intensity).toFixed(2)}px)`,
    visibility: v < 0.01 ? 'hidden' : 'visible',
    pointerEvents: v > 0.5 ? 'auto' : 'none',
  };
}

const layout = {
  left: {
    wrap: 'md:items-center md:justify-start md:text-left',
    shade: 'md:bg-linear-to-r md:from-ink/75 md:via-ink/25 md:to-transparent',
    inner: '',
  },
  right: {
    wrap: 'md:items-center md:justify-end md:text-right',
    shade: 'md:bg-linear-to-l md:from-ink/75 md:via-ink/25 md:to-transparent',
    inner: 'md:ml-auto',
  },
  center: {
    wrap: 'md:items-center md:justify-center md:text-center',
    shade: 'md:bg-ink/35 md:bg-none',
    inner: 'md:mx-auto',
  },
};

export function StageContent({ stage }) {
  const Heading = stage.hero ? 'h1' : 'h2';
  const inner = layout[stage.position ?? 'left'].inner;
  const justify = stage.position === 'right' ? 'md:justify-end' : stage.position === 'center' ? 'md:justify-center' : '';
  return (
    <>
      {stage.label && <p className="eyebrow mb-4">{stage.label}</p>}
      <Heading className="font-display text-[clamp(2rem,4.4vw,3.75rem)] leading-[1.02] font-medium text-balance">
        {stage.heading}
      </Heading>
      {stage.description && (
        <p className={`mt-5 max-w-md text-base leading-relaxed text-sand/85 md:text-lg ${inner}`}>{stage.description}</p>
      )}
      {stage.stat && (
        <p className={`mt-6 flex max-w-sm items-baseline gap-3 border-t border-sand/20 pt-4 ${inner} ${justify}`}>
          <span className="font-display text-3xl text-brass">{stage.stat.value}</span>
          <span className="text-sm text-stone">{stage.stat.label}</span>
        </p>
      )}
      {(stage.primaryCta || stage.cta) && (
        <div className={`mt-8 flex flex-wrap gap-3 ${justify}`}>
          {stage.primaryCta && <a href={stage.primaryCta.href} className="btn btn-primary">{stage.primaryCta.label}</a>}
          {stage.secondaryCta && <a href={stage.secondaryCta.href} className="btn btn-ghost">{stage.secondaryCta.label}</a>}
          {stage.cta && <a href={stage.cta.href} className="btn btn-primary">{stage.cta.label}</a>}
        </div>
      )}
    </>
  );
}

/** Full-viewport overlay for one story stage. Mobile: bottom-anchored; desktop: per `position`. */
export default function VideoStage({ ref, stage, style }) {
  const l = layout[stage.position ?? 'left'];
  return (
    <div ref={ref} style={style} className={`absolute inset-0 flex items-end will-change-[opacity,transform] ${l.wrap}`}>
      <div aria-hidden="true" className={`absolute inset-0 bg-linear-to-t from-ink/85 via-ink/30 to-transparent ${l.shade}`} />
      <div className="relative w-full max-w-2xl px-5 pb-28 [text-shadow:0_2px_24px_rgb(0_0_0/0.35)] sm:px-8 md:px-12 md:pb-0 lg:px-20">
        <StageContent stage={stage} />
      </div>
    </div>
  );
}
