import { useEffect, useState } from 'react';
import { business } from '../data/business';
import { navigation, headerCta } from '../data/navigation';
import MobileMenu from './MobileMenu';

// Text wordmark. Swap the inner spans for an <img> when an approved logo file is available.
const [wordmark, ...rest] = business.name.split(' ');

export function Logo() {
  return (
    <a href="#top" aria-label={`${business.name} — back to top`} className="flex min-h-11 flex-col justify-center leading-none">
      <span className="font-display text-[1.75rem] tracking-[0.04em]">{wordmark}</span>
      {rest.length > 0 && <span className="mt-1 text-[0.58rem] font-semibold uppercase tracking-[0.46em] opacity-75">{rest.join(' ')}</span>}
    </a>
  );
}

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    // Threshold flip only — React skips re-render when the boolean doesn't change.
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b transition-[background-color,border-color,backdrop-filter] duration-500 ${
        scrolled ? 'border-sand/10 bg-ink/92 backdrop-blur-md' : 'border-transparent bg-transparent'
      }`}
    >
      <a href="#studio" className="sr-only rounded bg-brass px-4 py-2 text-ink focus:not-sr-only focus:absolute focus:left-4 focus:top-4">
        Skip to content
      </a>
      <div className="shell flex h-18 items-center justify-between gap-6">
        <Logo />
        <nav aria-label="Primary" className="hidden lg:block">
          <ul className="flex items-center gap-8 text-sm font-medium">
            {navigation.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="relative py-2 text-sand/85 transition-colors after:absolute after:inset-x-0 after:bottom-1 after:h-px after:origin-left after:scale-x-0 after:bg-brass after:transition-transform after:duration-500 hover:text-sand hover:after:scale-x-100"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <a href={headerCta.href} className="btn btn-primary hidden lg:inline-flex">{headerCta.label}</a>
        <button
          type="button"
          className="grid size-11 place-items-center rounded-full border border-sand/25 lg:hidden"
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          aria-label="Open menu"
          onClick={() => setMenuOpen(true)}
        >
          <svg aria-hidden="true" viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.8">
            <path d="M4 8h16M4 16h16" />
          </svg>
        </button>
      </div>
      <MobileMenu open={menuOpen} onClose={() => setMenuOpen(false)} />
    </header>
  );
}
