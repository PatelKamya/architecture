import { useState } from 'react';
import { business } from '../data/business';
import { testimonials } from '../data/testimonials';
import { imageSet } from '../lib/utils';

const pad = (n) => String(n).padStart(2, '0');

// Renders nothing until verified testimonials are added to src/data/testimonials.js.
export default function TestimonialsSection() {
  const [index, setIndex] = useState(0);
  if (!testimonials.length) return null;

  const t = testimonials[index];
  const go = (dir) => setIndex((index + dir + testimonials.length) % testimonials.length);
  const { label, title } = business.sections.testimonials;

  return (
    <section id="testimonials" aria-labelledby="testimonials-title" className="theme-light sketch sketch-interior bg-paper py-16 text-charcoal md:py-24">
      <div className="shell grid gap-10 md:grid-cols-12 md:gap-8">
        <div className="md:col-span-3">
          <p className="kicker text-bronze">{label}</p>
          <h2 id="testimonials-title" className="sr-only">{title}</h2>
          {testimonials.length > 1 && (
            <div className="mt-8 flex items-center gap-4">
              <button type="button" onClick={() => go(-1)} aria-label="Previous testimonial" className="grid size-11 place-items-center border border-charcoal/30 transition hover:bg-charcoal hover:text-ivory">←</button>
              <button type="button" onClick={() => go(1)} aria-label="Next testimonial" className="grid size-11 place-items-center border border-charcoal/30 transition hover:bg-charcoal hover:text-ivory">→</button>
              <span className="kicker text-graphite">
                {pad(index + 1)} / {pad(testimonials.length)}
              </span>
            </div>
          )}
        </div>

        <figure key={index} aria-live="polite" className={`animate-fade-in grid gap-10 md:col-span-9 ${t.image ? 'lg:grid-cols-[1fr_16rem]' : ''}`}>
          <div>
            <blockquote className="display text-[clamp(1.5rem,2.8vw,2.5rem)] leading-[1.15]">“{t.quote}”</blockquote>
            <figcaption className="mt-8 border-t border-charcoal/15 pt-5">
              <span className="block font-semibold">{t.name}</span>
              {t.project && <span className="kicker mt-2 block text-bronze">{t.project}</span>}
            </figcaption>
          </div>
          {t.image && (
            <img {...imageSet(t.image)} sizes="16rem" alt="" loading="lazy" decoding="async" className="aspect-[4/5] w-full object-cover" />
          )}
        </figure>
      </div>
    </section>
  );
}
