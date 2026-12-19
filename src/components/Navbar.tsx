import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { PROFILE } from '../data/profile';

const NAV_LINKS = [
  { label: 'Work', href: '#work' },
  { label: 'Writing', href: '#writing' },
  { label: 'About', href: '#about' },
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

  const handleNavClick = () => {
    setMobileOpen(false);
  };

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-colors duration-200 ${
        scrolled || mobileOpen
          ? 'border-b border-[#232329] bg-[#09090b]/92 backdrop-blur-md'
          : 'border-b border-transparent bg-[#09090b]/80 backdrop-blur-sm'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-6 md:px-10">
        {/* Zone 1: Brand wordmark */}
        <a
          href="#top"
          className="font-display whitespace-nowrap shrink-0 text-lg font-semibold tracking-tight text-[#f4f4f5] transition-colors hover:text-[#e5a93b]"
        >
          {PROFILE.brand}
        </a>

        {/* Zone 2: Navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-8 text-sm text-[#a8a8b3]"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="whitespace-nowrap shrink-0 relative py-1 transition-colors duration-150 hover:text-[#f4f4f5] after:absolute after:bottom-0 after:left-0 after:h-px after:w-0 after:bg-[#e5a93b] after:transition-all after:duration-200 hover:after:w-full"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Primary action */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onContactClick}
            className="hidden md:inline-flex whitespace-nowrap shrink-0 items-center justify-center rounded-md bg-[#f4f4f5] px-4 py-2 text-xs font-semibold text-[#09090b] transition-colors duration-150 hover:bg-[#e5a93b] cursor-pointer"
          >
            Get in touch
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-[#232329] text-[#f4f4f5] transition-colors hover:border-[#32323b] md:hidden cursor-pointer"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen ? (
        <nav
          aria-label="Mobile navigation"
          className="border-t border-[#232329] bg-[#09090b] px-6 py-4 md:hidden"
        >
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={handleNavClick}
                className="flex min-h-11 items-center border-b border-[#232329]/70 text-sm text-[#a8a8b3] transition-colors last:border-b-0 hover:text-[#f4f4f5]"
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
              className="mt-3 inline-flex min-h-11 w-full items-center justify-center rounded-md bg-[#f4f4f5] px-4 py-2.5 text-sm font-semibold text-[#09090b] transition-colors hover:bg-[#e5a93b] cursor-pointer"
            >
              Get in touch
            </button>
          </div>
        </nav>
      ) : null}
    </header>
  );
}
