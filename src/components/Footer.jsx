import { business } from '../data/business';
import { navigation } from '../data/navigation';
import { services } from '../data/productsOrServices';
import { Logo } from './Header';

// Brand-specific hover treatments; full class strings so Tailwind can see them.
const icons = {
  instagram: {
    hover: 'hover:border-transparent hover:bg-[linear-gradient(45deg,#f09433,#e6683c,#dc2743,#cc2366,#bc1888)]',
    svg: (
      <g fill="none" stroke="currentColor" strokeWidth="1.8">
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r="0.6" fill="currentColor" />
      </g>
    ),
  },
  linkedin: {
    hover: 'hover:border-transparent hover:bg-[#0A66C2]',
    svg: <path fill="currentColor" d="M4 9h3v11H4zM5.5 3.8a1.75 1.75 0 110 3.5 1.75 1.75 0 010-3.5zM10 9h3v1.6c.5-.9 1.7-1.8 3.4-1.8 3 0 3.6 2 3.6 4.6V20h-3v-5.6c0-1.3 0-3-1.9-3s-2.1 1.4-2.1 2.9V20h-3z" />,
  },
  pinterest: {
    hover: 'hover:border-transparent hover:bg-[#E60023]',
    svg: <path fill="currentColor" d="M12 2a10 10 0 00-3.6 19.3c-.1-.8-.2-2 0-2.9l1.2-5s-.3-.6-.3-1.5c0-1.4.8-2.5 1.8-2.5.9 0 1.3.6 1.3 1.4 0 .9-.5 2.1-.8 3.3-.2 1 .5 1.8 1.5 1.8 1.8 0 3.1-1.9 3.1-4.6 0-2.4-1.7-4.1-4.2-4.1-2.9 0-4.5 2.1-4.5 4.4 0 .9.3 1.8.8 2.3l.1.3-.3 1.2c0 .2-.2.3-.4.2-1.3-.6-2.1-2.5-2.1-4 0-3.3 2.4-6.3 6.9-6.3 3.6 0 6.4 2.6 6.4 6 0 3.6-2.2 6.4-5.4 6.4-1 0-2-.5-2.3-1.2l-.6 2.4c-.2.9-.9 2.1-1.3 2.8A10 10 0 1012 2z" />,
  },
  facebook: {
    hover: 'hover:border-transparent hover:bg-[#1877F2]',
    svg: <path fill="currentColor" d="M14 8.5V6.8c0-.8.5-1 1-1h2.2V2.1L14.3 2C11 2 10.3 4.4 10.3 6v2.5H8V12h2.3v10H14V12h2.8l.4-3.5z" />,
  },
  youtube: {
    hover: 'hover:border-transparent hover:bg-[#FF0000]',
    svg: <path fill="currentColor" d="M21.6 7.2a2.5 2.5 0 00-1.8-1.8C18.2 5 12 5 12 5s-6.2 0-7.8.4A2.5 2.5 0 002.4 7.2 26 26 0 002 12a26 26 0 00.4 4.8 2.5 2.5 0 001.8 1.8c1.6.4 7.8.4 7.8.4s6.2 0 7.8-.4a2.5 2.5 0 001.8-1.8A26 26 0 0022 12a26 26 0 00-.4-4.8zM10 15V9l5.2 3z" />,
  },
};

const linkClass = 'inline-block py-1.5 text-ivory/65 transition-colors hover:text-ivory';

export default function Footer() {
  const { contact, social } = business;
  const hasContact = contact.email || contact.phone || contact.whatsapp || contact.address.length;

  return (
    <footer className="bg-[#1c1c1c] text-ivory">
      <div className="shell flex flex-col gap-8 border-b border-ivory/10 py-14 md:flex-row md:items-end md:justify-between md:py-20">
        <p className="display max-w-3xl text-[clamp(2rem,4.2vw,3.75rem)]">Have a project in mind?</p>
        <a href="#consultation" className="btn-line shrink-0 self-start border-ivory/40 text-ivory hover:bg-ivory hover:text-charcoal md:self-auto">
          Start an enquiry <span aria-hidden="true">→</span>
        </a>
      </div>

      <div className="shell grid gap-12 py-12 text-sm sm:grid-cols-2 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <Logo />
          <p className="mt-6 max-w-sm leading-relaxed text-ivory/65">{business.description}</p>
          {social.length > 0 && (
            <ul className="mt-8 flex gap-3" aria-label="Social media">
              {social.map((s) => (
                <li key={s.name}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`${business.name} on ${s.name}`}
                    className={`grid size-11 place-items-center rounded-full border border-ivory/25 text-ivory/80 transition duration-300 hover:text-white ${icons[s.icon]?.hover ?? ''}`}
                  >
                    <svg aria-hidden="true" viewBox="0 0 24 24" className="size-5">{icons[s.icon]?.svg}</svg>
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>

        <nav aria-label="Footer" className="lg:col-span-2 lg:col-start-6">
          <p className="kicker text-brass">Studio</p>
          <ul className="mt-5">
            {navigation.map((n) => (
              <li key={n.href}><a href={n.href} className={linkClass}>{n.label}</a></li>
            ))}
          </ul>
        </nav>

        <div className="lg:col-span-3">
          <p className="kicker text-brass">Expertise</p>
          <ul className="mt-5">
            {services.map((s) => (
              <li key={s.id}><a href="#services" className={linkClass}>{s.title}</a></li>
            ))}
          </ul>
        </div>

        <address className="not-italic lg:col-span-2">
          <p className="kicker text-brass">Contact</p>
          <div className="mt-5 space-y-1">
            {contact.address.length > 0 && (
              <p className="pb-3 text-ivory/65">{contact.address.map((l) => <span key={l} className="block">{l}</span>)}</p>
            )}
            {contact.email && <a href={`mailto:${contact.email}`} className={`${linkClass} break-all`}>{contact.email}</a>}
            {contact.phone && <a href={contact.phoneHref || `tel:${contact.phone.replace(/[^\d+]/g, '')}`} className={`${linkClass} block`}>{contact.phone}</a>}
            {contact.whatsapp && <a href={`https://wa.me/${contact.whatsapp}`} target="_blank" rel="noreferrer" className={`${linkClass} block`}>WhatsApp</a>}
            {!hasContact && <a href="#consultation" className={linkClass}>Send a project enquiry</a>}
          </div>
        </address>
      </div>

      <div className="border-t border-ivory/10">
        <div className="shell flex flex-col gap-3 py-6 text-xs text-ivory/55 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} {business.name}. All rights reserved.</p>
          <a href="#top" className="inline-block py-2 hover:text-ivory">Back to top ↑</a>
        </div>
      </div>
    </footer>
  );
}
