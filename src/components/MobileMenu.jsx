import { useEffect, useRef } from 'react';
import { business } from '../data/business';
import { navigation, headerCta } from '../data/navigation';

// Native modal <dialog>: built-in focus trap, Escape to close, inert background.
export default function MobileMenu({ open, onClose }) {
  const ref = useRef(null);

  useEffect(() => {
    const dialog = ref.current;
    if (open && !dialog.open) {
      document.documentElement.style.overflow = 'hidden';
      dialog.showModal();
    }
  }, [open]);

  // Unlock scroll synchronously so a nav link's own anchor jump still happens.
  const close = () => {
    document.documentElement.style.overflow = '';
    ref.current?.close();
  };

  return (
    <dialog
      ref={ref}
      id="mobile-menu"
      aria-label="Site menu"
      onClose={() => {
        document.documentElement.style.overflow = '';
        onClose();
      }}
      className="m-0 h-dvh max-h-none w-full max-w-none bg-ink text-sand opacity-0 transition-opacity duration-300 open:flex open:flex-col open:opacity-100 starting:open:opacity-0"
    >
      <div className="shell flex h-18 items-center justify-between">
        <span className="font-display text-2xl">{business.name}</span>
        <button type="button" onClick={close} aria-label="Close menu" className="grid size-11 place-items-center rounded-full border border-sand/25">
          <svg aria-hidden="true" viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.8">
            <path d="M6 6l12 12M18 6L6 18" />
          </svg>
        </button>
      </div>
      <nav aria-label="Mobile" className="shell flex flex-1 flex-col justify-center">
        <ul className="space-y-2">
          {navigation.map((item) => (
            <li key={item.href}>
              <a href={item.href} onClick={close} className="block py-2 font-display text-4xl transition hover:text-brass">
                {item.label}
              </a>
            </li>
          ))}
        </ul>
        <a href={headerCta.href} onClick={close} className="btn btn-primary mt-10 self-start">{headerCta.label}</a>
      </nav>
      <div className="shell pb-8 text-sm text-stone">
        {business.contact.email && <a href={`mailto:${business.contact.email}`} className="block py-1">{business.contact.email}</a>}
        {business.contact.phone && <a href={business.contact.phoneHref} className="block py-1">{business.contact.phone}</a>}
      </div>
    </dialog>
  );
}
