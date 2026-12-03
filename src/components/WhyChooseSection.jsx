import { business } from '../data/business';
import { reasons } from '../data/advantages';
import { imageSet } from '../lib/utils';
import SectionHeading from './SectionHeading';

const { why } = business.sections;

export default function WhyChooseSection() {
  return (
    <section aria-labelledby="why-title" className="sketch sketch-interior sketch-left bg-charcoal py-16 text-ivory md:py-24">
      <div className="shell">
        <SectionHeading id="why-title" tone="dark" label={why.label} title={why.title} intro={why.intro} />

        <div data-reveal="mask" className="mt-12 aspect-[4/3] overflow-hidden md:mt-16 md:aspect-[21/9]">
          <img {...imageSet(why.image.name)} sizes="100vw" alt={why.image.alt} loading="lazy" decoding="async" className="h-full w-full object-cover" />
        </div>

        <ul className="mt-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-5 lg:gap-8">
          {reasons.map((r, i) => (
            <li key={r.title} data-reveal="up" style={{ '--i': i }} className="border-t border-ivory/20 pt-6">
              <span className="kicker text-brass">{String(i + 1).padStart(2, '0')}</span>
              <h3 className="display mt-4 text-2xl leading-tight">{r.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-ivory/70">{r.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
