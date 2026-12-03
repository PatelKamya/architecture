import { business } from '../data/business';
import { philosophy, philosophyImage } from '../data/advantages';
import { imageSet } from '../lib/utils';
import SectionHeading from './SectionHeading';

const numerals = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII'];
const tick = 'draw-fade absolute bg-bronze/60';

export default function ApproachSection() {
  return (
    <section id="approach" aria-labelledby="approach-title" className="theme-light bg-beige py-14 text-charcoal md:py-20">
      <div className="shell">
        <SectionHeading id="approach-title" {...business.sections.approach} />

        <div className="mt-10 grid gap-12 md:mt-14 lg:grid-cols-12 lg:gap-8">
          <figure className="group lg:sticky lg:top-28 lg:col-span-5 lg:self-start">
            {/* Drafting frame: dimension lines + offset outline draw in when scrolled into view. */}
            <div data-reveal="draw" className="relative isolate pl-9 pt-9 pr-4 pb-4">
              <span aria-hidden="true" className="draw-x absolute left-9 right-4 top-3 h-px bg-bronze/60" />
              <span aria-hidden="true" className={`${tick} left-9 top-1 h-4 w-px`} />
              <span aria-hidden="true" className={`${tick} right-4 top-1 h-4 w-px`} />
              <span aria-hidden="true" className="draw-fade kicker absolute left-[calc(50%+1rem)] top-0.5 -translate-x-1/2 bg-beige px-2 text-[0.6rem] text-bronze" style={{ '--d': 700 }}>
                4 200
              </span>

              <span aria-hidden="true" className="draw-y absolute bottom-4 left-3 top-9 w-px bg-bronze/60" style={{ '--d': 200 }} />
              <span aria-hidden="true" className={`${tick} left-1 top-9 h-px w-4`} />
              <span aria-hidden="true" className={`${tick} bottom-4 left-1 h-px w-4`} />
              <span aria-hidden="true" className="draw-fade kicker absolute left-0 top-1/2 -translate-x-[38%] -rotate-90 bg-beige px-2 text-[0.6rem] text-bronze" style={{ '--d': 900 }}>
                5 250
              </span>

              <span aria-hidden="true" className="draw-fade absolute bottom-0 left-14 right-0 top-14 -z-10 border border-bronze/35" style={{ '--d': 500 }} />

              <div data-reveal="mask" className="aspect-[4/3] overflow-hidden lg:aspect-[4/5]">
                <img
                  {...imageSet(philosophyImage.name)}
                  sizes="(min-width: 1024px) 40vw, 100vw"
                  alt={philosophyImage.alt}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover group-hover:scale-105"
                />
              </div>
            </div>
            <figcaption className="kicker mt-3 pl-9 text-graphite">{philosophyImage.caption}</figcaption>
          </figure>

          <ol className="lg:col-span-6 lg:col-start-7 lg:pt-9">
            {philosophy.map((p, i) => (
              <li
                key={p.title}
                data-reveal="up"
                style={{ '--i': i }}
                className="group/item relative grid grid-cols-[4rem_1fr] gap-x-5 py-7 md:grid-cols-[5.5rem_1fr] md:py-9"
              >
                {i > 0 && <span aria-hidden="true" className="absolute inset-x-0 top-0 h-px bg-charcoal/15" />}
                <span aria-hidden="true" className="absolute left-0 top-0 h-px w-full origin-left scale-x-0 bg-bronze transition-transform duration-700 group-hover/item:scale-x-100" />
                <span
                  aria-hidden="true"
                  className="display text-[clamp(2.6rem,4.6vw,4.25rem)] leading-[0.85] text-transparent transition-colors duration-500 [-webkit-text-stroke:1px_var(--color-bronze)] group-hover/item:text-bronze"
                >
                  {numerals[i]}
                </span>
                <div className="transition-transform duration-500 group-hover/item:translate-x-2">
                  <h3 className="display text-[clamp(1.4rem,2.1vw,1.9rem)]">{p.title}</h3>
                  <p className="mt-2 max-w-md text-base leading-relaxed text-graphite">{p.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
