import { useState } from 'react';
import { business } from '../data/business';
import { services } from '../data/productsOrServices';
import { imageSet } from '../lib/utils';
import SectionHeading from './SectionHeading';

const pad = (n) => String(n).padStart(2, '0');

// Desktop: an editorial index — hovering/focusing a discipline swaps the sticky image.
// Below lg: each discipline is stacked with its own image.
export default function ServicesSection() {
  const [active, setActive] = useState(0);

  return (
    <section id="services" aria-labelledby="services-title" className="theme-light sketch sketch-interior bg-ivory pb-16 pt-44 text-charcoal md:pb-24 md:pt-60">
      <div className="shell">
        <SectionHeading id="services-title" {...business.sections.services} />

        <div className="mt-16 grid gap-12 md:mt-24 lg:grid-cols-12">
          <ol className="border-t border-charcoal/15 lg:col-span-6">
            {services.map((s, i) => (
              <li
                key={s.id}
                data-reveal="up"
                style={{ '--i': i }}
                className="border-b border-charcoal/15"
                onMouseEnter={() => setActive(i)}
              >
                <button
                  type="button"
                  onClick={() => setActive(i)}
                  onFocus={() => setActive(i)}
                  aria-expanded={active === i}
                  className="grid w-full cursor-default grid-cols-[2.5rem_1fr] gap-x-4 py-5 text-left md:grid-cols-[3.5rem_1fr] md:py-6 lg:cursor-pointer"
                >
                  <span className="kicker pt-3 text-bronze">{pad(i + 1)}</span>
                  <span>
                    <span
                      className={`display block text-[clamp(1.5rem,2.4vw,2rem)] transition-colors duration-500 ${
                        active === i ? 'text-charcoal' : 'lg:text-charcoal/40'
                      }`}
                    >
                      {s.title}
                    </span>
                    {/* Always visible below lg; on desktop it expands for the active item. */}
                    <span
                      className={`grid transition-[grid-template-rows,opacity] duration-500 ${
                        active === i ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[1fr] lg:grid-rows-[0fr] lg:opacity-0'
                      }`}
                    >
                      <span className="overflow-hidden">
                        <span className="block max-w-md pt-3 leading-relaxed text-graphite">{s.description}</span>
                      </span>
                    </span>
                    <span className="mt-6 block aspect-[16/10] overflow-hidden lg:hidden">
                      <img {...imageSet(s.image)} sizes="100vw" alt={s.alt} loading="lazy" decoding="async" className="h-full w-full object-cover" />
                    </span>
                  </span>
                </button>
              </li>
            ))}
          </ol>

          <div className="hidden self-start lg:sticky lg:top-28 lg:col-span-5 lg:col-start-8 lg:block">
            <div data-reveal="mask" className="relative aspect-[4/5] overflow-hidden bg-beige">
              {services.map((s, i) => (
                <img
                  key={s.id}
                  {...imageSet(s.image)}
                  sizes="40vw"
                  alt={active === i ? s.alt : ''}
                  aria-hidden={active !== i}
                  loading="lazy"
                  decoding="async"
                  className={`absolute inset-0 h-full w-full object-cover transition-[opacity,scale,transform,clip-path] duration-1000 ease-out ${
                    active === i ? 'scale-100 opacity-100' : 'scale-105 opacity-0'
                  }`}
                />
              ))}
            </div>
            <p className="kicker mt-4 flex justify-between text-graphite">
              <span>{services[active].title}</span>
              <span>
                {pad(active + 1)} / {pad(services.length)}
              </span>
            </p>
          </div>
        </div>

        <a href="#consultation" className="link-arrow mt-12 text-charcoal">
          Discuss your project with the studio <span aria-hidden="true">→</span>
        </a>
      </div>
    </section>
  );
}
