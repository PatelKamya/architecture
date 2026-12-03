/** Editorial heading: small label in a narrow left column, oversized serif title to the right. */
export default function SectionHeading({ id, label, title, intro, tone = 'light' }) {
  const dark = tone === 'dark';
  return (
    <div className="grid gap-5 md:grid-cols-12 md:gap-8">
      <p data-reveal="up" className={`kicker md:col-span-3 md:pt-5 ${dark ? 'text-brass' : 'text-bronze'}`}>{label}</p>
      <div className="md:col-span-9">
        <h2 id={id} className="display text-[clamp(1.75rem,3.4vw,3rem)]">
          <span data-reveal="text">
            <span>{title}</span>
          </span>
        </h2>
        {intro && (
          <p data-reveal="up" style={{ '--i': 2 }} className={`mt-4 max-w-2xl text-base md:text-lg leading-relaxed ${dark ? 'text-stone' : 'text-graphite'}`}>
            {intro}
          </p>
        )}
      </div>
    </div>
  );
}
