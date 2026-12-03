import { useState } from 'react';
import { business } from '../data/business';
import { submitInquiry, NOT_CONFIGURED } from '../lib/submitInquiry';

const { contact, enquiry, sections } = business;
const EMPTY = { projectType: '', location: '', budget: '', timeline: '', name: '', email: '', phone: '', description: '' };

const rules = {
  projectType: (v) => (!v ? 'Please choose a project type.' : ''),
  name: (v) => (v.trim().length < 2 ? 'Please enter your full name.' : ''),
  email: (v) =>
    !v.trim() ? 'Please enter your email address.' : !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v) ? 'Please enter a valid email, e.g. name@example.com.' : '',
  phone: (v) => (v && !/^\+?[\d\s().-]{7,20}$/.test(v) ? 'Please enter a valid phone number, including country code if outside India.' : ''),
  description: (v) => (v.trim().length < 20 ? 'Please describe your project in a little more detail (at least 20 characters).' : ''),
};
const ORDER = ['projectType', 'name', 'email', 'phone', 'description'];

function validate(values) {
  return Object.fromEntries(ORDER.map((k) => [k, rules[k](values[k])]).filter(([, msg]) => msg));
}

function Field({ id, label, required, error, children, className = '' }) {
  return (
    <div className={className}>
      <label htmlFor={id} className="kicker block text-graphite">
        {label}
        {required ? <span className="text-bronze"> *</span> : <span className="normal-case tracking-normal"> (optional)</span>}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} className="mt-2 text-sm text-[#a2452c]">
          {error}
        </p>
      )}
    </div>
  );
}

function SelectField({ options, ...props }) {
  return (
    <div className="relative">
      <select {...props} className={`${props.className} appearance-none pr-8`}>
        <option value="">Select…</option>
        {options.map((o) => (
          <option key={o}>{o}</option>
        ))}
      </select>
      <svg aria-hidden="true" viewBox="0 0 24 24" className="pointer-events-none absolute right-0 top-1/2 size-4 -translate-y-1/2" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M6 9l6 6 6-6" />
      </svg>
    </div>
  );
}

function ContactDetails() {
  const hasAny = contact.whatsapp || contact.email || contact.phone || contact.address.length || contact.hours.length;
  if (!hasAny) {
    return import.meta.env.DEV ? (
      <p className="mt-10 border border-dashed border-bronze/60 p-4 text-sm text-bronze">
        Dev note: add the studio's verified WhatsApp, email, phone and address in <code>src/data/business.js</code> — they are hidden until set.
      </p>
    ) : null;
  }

  return (
    <div className="mt-10 space-y-10">
      {(contact.whatsapp || contact.email) && (
        <div className="flex flex-wrap gap-3">
          {contact.whatsapp && (
            <a href={`https://wa.me/${contact.whatsapp}`} target="_blank" rel="noreferrer" className="btn-solid">
              <svg aria-hidden="true" viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round">
                <path d="M3 21l1.6-4.7A8.5 8.5 0 1112 20.5a8.4 8.4 0 01-4.2-1.1L3 21z" />
              </svg>
              Chat on WhatsApp
            </a>
          )}
          {contact.email && (
            <a href={`mailto:${contact.email}`} className="btn-line text-charcoal">
              Email the studio
            </a>
          )}
        </div>
      )}

      <address className="grid gap-8 not-italic sm:grid-cols-2">
        {(contact.email || contact.phone) && (
          <div>
            <p className="kicker text-bronze">Contact</p>
            {contact.email && <a href={`mailto:${contact.email}`} className="mt-3 block break-all hover:text-bronze">{contact.email}</a>}
            {contact.phone && <a href={contact.phoneHref || `tel:${contact.phone.replace(/[^\d+]/g, '')}`} className="mt-1 block hover:text-bronze">{contact.phone}</a>}
          </div>
        )}
        {contact.address.length > 0 && (
          <div>
            <p className="kicker text-bronze">Studio</p>
            <p className="mt-3">{contact.address.map((l) => <span key={l} className="block">{l}</span>)}</p>
            {contact.mapLink && (
              <a href={contact.mapLink} target="_blank" rel="noreferrer" className="link-arrow text-charcoal">
                Get directions <span aria-hidden="true">→</span>
              </a>
            )}
          </div>
        )}
        {contact.hours.length > 0 && (
          <div>
            <p className="kicker text-bronze">Studio hours</p>
            <dl className="mt-3 text-graphite">
              {contact.hours.map((h) => (
                <div key={h.days} className="flex justify-between gap-4 py-0.5">
                  <dt>{h.days}</dt>
                  <dd className="text-charcoal">{h.time}</dd>
                </div>
              ))}
            </dl>
          </div>
        )}
      </address>

      {contact.mapEmbedUrl && (
        <iframe
          src={contact.mapEmbedUrl}
          title={`Map showing the ${business.name} studio`}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="aspect-[4/3] w-full border-0 grayscale"
        />
      )}
    </div>
  );
}

export default function ConversionSection() {
  const [values, setValues] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle | submitting | sent | mailto | error | unconfigured

  const bind = (name) => ({
    id: name,
    name,
    value: values[name],
    onChange: (e) => {
      setValues((v) => ({ ...v, [name]: e.target.value }));
      if (errors[name]) setErrors((er) => ({ ...er, [name]: rules[name](e.target.value) || undefined }));
    },
    onBlur: (e) => rules[name] && values[name] && setErrors((er) => ({ ...er, [name]: rules[name](e.target.value) || undefined })),
    'aria-invalid': errors[name] ? true : undefined,
    'aria-describedby': errors[name] ? `${name}-error` : undefined,
    className: 'input-line mt-1',
  });

  const onSubmit = async (e) => {
    e.preventDefault();
    const found = validate(values);
    setErrors(found);
    const first = ORDER.find((k) => found[k]);
    if (first) {
      document.getElementById(first)?.focus();
      return;
    }
    setStatus('submitting');
    try {
      const { via } = await submitInquiry(values);
      setStatus(via === 'api' ? 'sent' : 'mailto');
      if (via === 'api') setValues(EMPTY);
    } catch (err) {
      setStatus(err.message === NOT_CONFIGURED ? 'unconfigured' : 'error');
    }
  };

  return (
    <section id="consultation" aria-labelledby="enquiry-title" className="theme-light sketch sketch-facade sketch-left bg-ivory py-16 text-charcoal md:py-24">
      <div className="shell grid gap-16 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-5">
          <p data-reveal="up" className="kicker text-bronze">{sections.enquiry.label}</p>
          <h2 id="enquiry-title" className="display mt-5 text-[clamp(2rem,4.2vw,3.75rem)]">
            <span data-reveal="text">
              <span>{sections.enquiry.title}</span>
            </span>
          </h2>
          <p data-reveal="up" style={{ '--i': 2 }} className="mt-6 max-w-md text-lg leading-relaxed text-graphite">{sections.enquiry.intro}</p>
          <ContactDetails />
        </div>

        <div data-reveal="up" className="lg:col-span-6 lg:col-start-7">
          {status === 'sent' ? (
            <div role="status" className="border-t border-charcoal/15 pt-10">
              <p className="kicker text-bronze">Enquiry sent</p>
              <h3 className="display mt-4 text-3xl">Thank you — we have received your enquiry.</h3>
              <p className="mt-4 max-w-md leading-relaxed text-graphite">The studio will review your project details and contact you to arrange a first conversation.</p>
              <button type="button" onClick={() => setStatus('idle')} className="btn-line mt-8 text-charcoal">Send another enquiry</button>
            </div>
          ) : (
            <form noValidate onSubmit={onSubmit} aria-describedby="form-note" className="grid gap-x-8 gap-y-9 sm:grid-cols-2">
              <Field id="projectType" label="Project type" required error={errors.projectType}>
                <SelectField options={enquiry.projectTypes} {...bind('projectType')} />
              </Field>
              <Field id="location" label="Project location">
                <input type="text" autoComplete="address-level2" placeholder="City or area" {...bind('location')} />
              </Field>
              <Field id="budget" label="Approximate budget">
                <SelectField options={enquiry.budgets} {...bind('budget')} />
              </Field>
              <Field id="timeline" label="Expected timeline">
                <SelectField options={enquiry.timelines} {...bind('timeline')} />
              </Field>
              <Field id="name" label="Name" required error={errors.name}>
                <input type="text" autoComplete="name" {...bind('name')} />
              </Field>
              <Field id="email" label="Email address" required error={errors.email}>
                <input type="email" autoComplete="email" inputMode="email" {...bind('email')} />
              </Field>
              <Field id="phone" label="Phone number" error={errors.phone} className="sm:col-span-2">
                <input type="tel" autoComplete="tel" inputMode="tel" {...bind('phone')} />
              </Field>
              <Field id="description" label="Project description" required error={errors.description} className="sm:col-span-2">
                <textarea rows={4} placeholder="Site, size, what you'd like to build or change, and anything important to you." {...bind('description')} />
              </Field>

              <div role="alert" className="sm:col-span-2 empty:hidden">
                {status === 'error' && (
                  <p className="border-l-2 border-[#a2452c] pl-4 text-sm text-charcoal">
                    Your enquiry could not be sent. Please check your connection and try again{contact.email && <>, or email <a href={`mailto:${contact.email}`} className="underline">{contact.email}</a></>}.
                  </p>
                )}
                {status === 'unconfigured' && (
                  <p className="border-l-2 border-[#a2452c] pl-4 text-sm text-charcoal">
                    Online enquiries are not connected yet. Please contact the studio directly using the details on this page.
                  </p>
                )}
                {status === 'mailto' && (
                  <p className="border-l-2 border-bronze pl-4 text-sm text-charcoal">
                    Your email app should now be open with your enquiry filled in — press send there to reach the studio. If nothing opened, write to{' '}
                    <a href={`mailto:${contact.email}`} className="underline">{contact.email}</a>.
                  </p>
                )}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-6 sm:col-span-2">
                <p id="form-note" className="text-xs text-graphite"><span className="text-bronze">*</span> Required fields</p>
                <button type="submit" disabled={status === 'submitting'} className="btn-solid">
                  {status === 'submitting' && <span aria-hidden="true" className="size-4 animate-spin rounded-full border-2 border-ivory/30 border-t-ivory" />}
                  {status === 'submitting' ? 'Sending…' : 'Send project enquiry'}
                  {status !== 'submitting' && <span aria-hidden="true">→</span>}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
