import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { PROFILE } from '../data/profile';

const NAV_LINKS = [
  { label: 'Portfolio', href: '#portfolio' },
  { label: 'Publications', href: '#publications' },
  { label: 'Experience', href: '#experience' },
  { label: 'Contact', href: '#contact' },
];

interface NavbarProps {
  onContactClick: () => void;
}

export function Navbar({ onContactClick }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 12);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-colors duration-200 ${
        scrolled || mobileOpen
          ? 'border-b border-[#1e3a63] bg-[#071226]/95 backdrop-blur-md'
          : 'border-b border-transparent bg-[#071226]/85 backdrop-blur-sm'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-6 md:px-10">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="#top"
          className="font-display whitespace-nowrap shrink-0 text-lg font-semibold tracking-tight text-[#f3f6fb] transition-colors hover:text-[#e2b13c]"
        >
          {PROFILE.brand}
        </a>

        {/* Zone 2: 4 Single-line Navigation Links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-8 text-sm text-[#b7c6de]"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="whitespace-nowrap shrink-0 relative py-1 transition-colors duration-150 hover:text-[#f3f6fb] after:absolute after:bottom-0 after:left-0 after:h-px after:w-0 after:bg-[#e2b13c] after:transition-all after:duration-200 hover:after:w-full"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: 1 Primary Action */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onContactClick}
            className="hidden md:inline-flex whitespace-nowrap shrink-0 items-center justify-center rounded-md bg-[#e2b13c] px-4 py-2 text-xs font-semibold text-[#071226] transition-colors duration-150 hover:bg-[#f0c454] cursor-pointer"
          >
            Get in touch
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-[#1e3a63] text-[#f3f6fb] transition-colors hover:border-[#2d5187] md:hidden cursor-pointer"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {mobileOpen ? (
        <nav
          aria-label="Mobile navigation"
          className="border-t border-[#1e3a63] bg-[#071226] px-6 py-4 md:hidden"
        >
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="flex min-h-11 items-center border-b border-[#1e3a63]/70 text-sm text-[#b7c6de] transition-colors last:border-b-0 hover:text-[#f3f6fb]"
              >
                {link.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onContactClick();
              }}
              className="mt-3 inline-flex min-h-11 w-full items-center justify-center rounded-md bg-[#e2b13c] px-4 py-2.5 text-sm font-semibold text-[#071226] transition-colors hover:bg-[#f0c454] cursor-pointer"
            >
              Get in touch
            </button>
          </div>
        </nav>
      ) : null}
    </header>
  );
}
