import { useEffect, useRef, useState } from 'react';
import { business } from '../data/business';
import { projects } from '../data/projects';
import { imageSet } from '../lib/utils';
import SectionHeading from './SectionHeading';

const pad = (n) => String(n).padStart(2, '0');

// Asymmetric 12-column placement, cycled per project.
const placement = [
  'md:col-span-5',
  'md:col-span-3 md:col-start-8 md:mt-16',
  'md:col-span-3 md:col-start-2',
  'md:col-span-5 md:col-start-6 md:mt-10',
  'md:col-span-3 md:col-start-3',
];

// Decorative line drawings ("prints") laid over the drafting grid.
const stroke = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.25, vectorEffect: 'non-scaling-stroke' };
function FloorPlan({ className }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 400 300" className={className}>
      <g {...stroke}>
        {/* outer + inner walls */}
        <path d="M40 40h320v220H40z" strokeWidth="3" />
        <path d="M200 40v90M200 170v90M40 150h110M250 150h110" strokeWidth="2" />
        {/* door swings */}
        <path d="M150 150a40 40 0 0 1 40-40M250 150a40 40 0 0 0-40-40" strokeDasharray="3 3" />
        {/* stair */}
        <path d="M290 170v90M300 170v90M310 170v90M320 170v90M330 170v90M340 170v90M350 170v90" />
        {/* dimension lines */}
        <path d="M40 20h320M40 14v12M200 14v12M360 14v12M380 40v220M374 40h12M374 260h12" />
      </g>
      <g fill="currentColor" fontFamily="Manrope, sans-serif" fontSize="9" letterSpacing="2">
        <text x="110" y="16" textAnchor="middle">6400</text>
        <text x="280" y="16" textAnchor="middle">6400</text>
        <text x="95" y="100" textAnchor="middle">LIVING</text>
        <text x="280" y="100" textAnchor="middle">STUDY</text>
        <text x="110" y="210" textAnchor="middle">KITCHEN</text>
        <text x="40" y="290">PLAN · 1:100</text>
      </g>
    </svg>
  );
}
function Elevation({ className }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 400 220" className={className}>
      <g {...stroke}>
        <path d="M10 200h380" strokeWidth="2.5" />
        <path d="M60 200V80l140-50 140 50v120" strokeWidth="2" />
        <path d="M90 200v-70h50v70M230 110h80v50h-80zM270 110v50M230 135h80" />
        <path d="M200 30v-15M190 15h20" />
        <path d="M30 80h20M30 200h20M40 80v120" />
      </g>
      <g fill="currentColor" fontFamily="Manrope, sans-serif" fontSize="9" letterSpacing="2">
        <text x="60" y="215">SOUTH ELEVATION · 1:200</text>
      </g>
    </svg>
  );
}
const aspect = { landscape: 'aspect-[4/3]', portrait: 'aspect-[4/5]' };

function ProjectDialog({ index, onChange, onClose }) {
  const ref = useRef(null);
  const project = index === null ? null : projects[index];

  useEffect(() => {
    const dialog = ref.current;
    if (!project) return;
    if (!dialog.open) {
      document.documentElement.style.overflow = 'hidden';
      dialog.showModal();
    }
    dialog.scrollTop = 0;
  }, [project]);

  const next = project && projects[(index + 1) % projects.length];
  const facts = project && [
    ['Project type', project.type],
    ['Category', project.category],
    ['Location', project.location],
  ];

  return (
    <dialog
      ref={ref}
      aria-labelledby="project-title"
      onClose={() => {
        document.documentElement.style.overflow = '';
        onClose();
      }}
      className="theme-light m-0 h-dvh max-h-none w-full max-w-none overflow-y-auto bg-paper p-0 text-charcoal opacity-0 transition-opacity duration-500 open:opacity-100 starting:open:opacity-0"
    >
      {project && (
        <>
          <div className="sticky top-0 z-10 border-b border-charcoal/10 bg-paper/90 backdrop-blur-md">
            <div className="shell flex h-16 items-center justify-between">
              <p className="kicker text-bronze">
                {project.category}
                <span className="ml-3 text-graphite">
                  {pad(index + 1)} / {pad(projects.length)}
                </span>
              </p>
              <button type="button" onClick={() => ref.current.close()} className="link-arrow px-2">
                Close
                <svg aria-hidden="true" viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M6 6l12 12M18 6L6 18" />
                </svg>
              </button>
            </div>
          </div>

          <article key={project.slug} className="shell animate-fade-in pb-24 pt-12 md:pt-20">
            <header className="grid gap-10 md:grid-cols-12 md:gap-8">
              <h2 id="project-title" className="display text-[clamp(2.25rem,5vw,4.5rem)] md:col-span-8">{project.title}</h2>
              <dl className="grid grid-cols-2 gap-6 self-end text-sm md:col-span-4">
                {facts.filter(([, v]) => v).map(([k, v]) => (
                  <div key={k}>
                    <dt className="kicker text-bronze">{k}</dt>
                    <dd className="mt-2 text-base">{v}</dd>
                  </div>
                ))}
              </dl>
            </header>

            <figure className="mt-12 md:mt-16">
              <img src={imageSet(project.images[0].name).src} alt={project.images[0].alt} className="max-h-[85dvh] w-full object-cover" />
              <figcaption className="kicker mt-3 text-graphite">{project.images[0].view}</figcaption>
            </figure>

            <div className="mt-16 grid gap-12 md:mt-24 md:grid-cols-12 md:gap-8">
              <section className="md:col-span-6">
                <h3 className="kicker text-bronze">Overview</h3>
                <p className="display mt-5 text-[clamp(1.4rem,2.2vw,1.9rem)] leading-snug">{project.overview}</p>
              </section>
              <section className="md:col-span-5 md:col-start-8">
                <h3 className="kicker text-bronze">Design concept</h3>
                <p className="mt-5 text-lg leading-relaxed text-graphite">{project.concept}</p>
              </section>
            </div>

            {project.images.length > 1 && (
              <div className="mt-16 grid gap-12 md:mt-24 md:grid-cols-12 md:gap-8">
                {project.images.slice(1).map((img, i) => (
                  <figure key={img.name} className={i % 2 ? 'md:col-span-5 md:col-start-8 md:mt-32' : 'md:col-span-8 md:col-start-3'}>
                    <img src={imageSet(img.name).src} alt={img.alt} loading="lazy" decoding="async" className="w-full object-cover" />
                    <figcaption className="kicker mt-3 text-graphite">{img.view}</figcaption>
                  </figure>
                ))}
              </div>
            )}

            <div className="mt-24 flex flex-wrap items-end justify-between gap-8 border-t border-charcoal/15 pt-10">
              <button type="button" onClick={() => onChange((index + 1) % projects.length)} className="group text-left">
                <span className="kicker block text-bronze">Next project</span>
                <span className="display mt-3 inline-flex items-center gap-4 text-[clamp(1.6rem,3vw,2.6rem)]">
                  {next.title}
                  <span aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-2">→</span>
                </span>
              </button>
              <a href="#consultation" onClick={() => ref.current.close()} className="btn-solid">
                Discuss a similar project
              </a>
            </div>
          </article>
        </>
      )}
    </dialog>
  );
}

export default function ProjectsSection() {
  const [active, setActive] = useState(null);

  return (
    <section id="projects" aria-labelledby="projects-title" className="theme-light blueprint relative overflow-hidden bg-paper py-14 text-charcoal md:py-20">
      <FloorPlan className="pointer-events-none absolute -right-10 top-10 hidden w-[30rem] text-bronze/25 lg:block" />
      <Elevation className="pointer-events-none absolute -left-16 bottom-16 hidden w-[26rem] text-bronze/20 lg:block" />
      <div className="shell relative">
        <SectionHeading id="projects-title" {...business.sections.projects} />

        <div className="mt-12 grid gap-x-8 gap-y-12 md:grid-cols-12 md:gap-y-10">
          {projects.map((p, i) => (
            <article key={p.slug} className={placement[i % placement.length]}>
              <button
                type="button"
                onClick={() => setActive(i)}
                aria-haspopup="dialog"
                aria-label={`View project: ${p.title}`}
                className="group block w-full text-left"
              >
                <div className="crop-marks">
                <div data-reveal="mask" className={`overflow-hidden bg-beige ${aspect[p.cover.orientation]}`}>
                  <img
                    {...imageSet(p.cover.name)}
                    sizes="(min-width: 768px) 40vw, 100vw"
                    alt={p.images[0].alt}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover group-hover:scale-[1.04]"
                  />
                </div>
                </div>
                <p className="kicker mt-2 flex justify-between text-[0.6rem] text-graphite">
                  <span>Sheet A-{pad(i + 1)}</span>
                  <span>{p.images[0].view}</span>
                </p>
                <div data-reveal="up" className="mt-4 flex items-start justify-between gap-6">
                  <div>
                    <p className="kicker text-bronze">
                      {p.category}
                      {p.location && <span className="text-graphite"> · {p.location}</span>}
                    </p>
                    <h3 className="display mt-2 text-[clamp(1.5rem,2.2vw,2rem)]">{p.title}</h3>
                  </div>
                  <span className="kicker mt-1 text-graphite">{pad(i + 1)}</span>
                </div>
                <span className="link-arrow text-charcoal/70 transition group-hover:gap-5 group-hover:text-charcoal">
                  View project <span aria-hidden="true">→</span>
                </span>
              </button>
            </article>
          ))}

          <div data-reveal="up" className="md:col-span-3 md:col-start-9 md:self-end">
            <p className="display text-2xl">Have a site or brief in mind?</p>
            <a href="#consultation" className="link-arrow mt-4 text-charcoal">
              Start a conversation <span aria-hidden="true">→</span>
            </a>
          </div>
        </div>
      </div>
      <ProjectDialog index={active} onChange={setActive} onClose={() => setActive(null)} />
    </section>
  );
}
