import { business } from '../data/business';
import { imageSet } from '../lib/utils';

const { about } = business;

export default function AboutSection() {
  return (
    // Pulls up over the end of the video; the gradient lip blends the final frame into the page.
    <section id="studio" aria-labelledby="studio-title" className="relative z-10 -mt-24">
      <div aria-hidden="true" className="h-24 bg-linear-to-b from-transparent to-ink" />
      <div className="bg-ink pt-10 md:pt-16">
        <div className="shell">
          <div className="grid gap-5 md:grid-cols-12 md:gap-8">
            <p data-reveal="up" className="kicker text-brass md:col-span-3 md:pt-5">{about.label}</p>
            <h2 id="studio-title" className="display text-[clamp(1.9rem,3.8vw,3.5rem)] text-sand md:col-span-9">
              <span data-reveal="text">
                <span>{about.statement}</span>
              </span>
            </h2>
          </div>

          <div className="mt-12 grid gap-12 md:mt-20 md:grid-cols-12 md:gap-8">
            <div data-reveal="mask" className="aspect-[4/3] overflow-hidden md:col-span-7 md:aspect-[16/11]">
              <img
                {...imageSet(about.images.main.name)}
                sizes="(min-width: 768px) 58vw, 100vw"
                alt={about.images.main.alt}
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover"
              />
            </div>

            <div className="md:col-span-4 md:col-start-9 md:pt-28">
              <p data-reveal="up" className="text-lg leading-relaxed text-stone">{about.intro}</p>
              <dl className="mt-10 space-y-8">
                {about.principles.map((p, i) => (
                  <div key={p.title} data-reveal="up" style={{ '--i': i + 1 }} className="border-t border-sand/15 pt-5">
                    <dt className="font-display text-2xl text-sand">{p.title}</dt>
                    <dd className="mt-2 leading-relaxed text-stone">{p.text}</dd>
                  </div>
                ))}
              </dl>
              <a href="#projects" className="link-arrow mt-10 text-sand hover:text-brass">
                Explore selected projects <span aria-hidden="true">→</span>
              </a>
            </div>
          </div>

          {/* Straddles into the light Expertise section to soften the dark → light change. */}
          <div className="relative z-10 grid md:grid-cols-12">
            <div data-reveal="mask" className="-mb-32 mt-14 aspect-[4/3] overflow-hidden md:col-span-5 md:col-start-2 md:-mb-48 md:mt-0">
              <img
                {...imageSet(about.images.secondary.name)}
                sizes="(min-width: 768px) 42vw, 100vw"
                alt={about.images.secondary.alt}
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
