import { business } from '../data/business';
import { process } from '../data/advantages';
import SectionHeading from './SectionHeading';

// Horizontal timeline from md up, vertical below. The connecting line draws in on reveal.
export default function ProcessSection() {
  return (
    <section id="process" aria-labelledby="process-title" className="theme-light sketch sketch-facade bg-ivory py-16 text-charcoal md:py-24">
      <div className="shell">
        <SectionHeading id="process-title" {...business.sections.process} />

        <ol className="relative mt-16 grid gap-14 md:mt-24 md:grid-cols-4 md:gap-8">
          <span
            aria-hidden="true"
            data-reveal="line"
            style={{ transitionDuration: '1.8s' }}
            className="absolute bottom-3 left-[5px] top-3 w-px origin-top bg-charcoal/25 md:bottom-auto md:left-0 md:right-0 md:top-[5px] md:h-px md:w-auto md:origin-left"
          />
          {process.map((p, i) => (
            <li key={p.step} data-reveal="up" style={{ '--i': i * 2 + 2 }} className="relative pl-10 md:pl-0 md:pt-14">
              <span aria-hidden="true" className="absolute left-0 top-1.5 size-[11px] rounded-full border border-charcoal bg-ivory md:top-0" />
              <span className="display block text-5xl text-bronze">{p.step}</span>
              <h3 className="display mt-4 text-[1.85rem] leading-tight">{p.title}</h3>
              <p className="mt-3 max-w-xs leading-relaxed text-graphite">{p.description}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
