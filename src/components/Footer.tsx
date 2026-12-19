import { ArrowUp } from 'lucide-react';
import { PROFILE } from '../data/profile';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-[#1e3a63] py-10">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-6 md:flex-row md:items-center md:justify-between md:px-10">
        <p className="text-xs text-[#8fa6c9] tabular-nums">
          © {year} {PROFILE.fullName}
          <span className="mx-2" aria-hidden="true">
            ·
          </span>
          {PROFILE.location}
        </p>

        <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-6 text-xs text-[#8fa6c9]">
          <a href="#portfolio" className="transition-colors hover:text-[#f3f6fb]">
            Portfolio
          </a>
          <a href="#publications" className="transition-colors hover:text-[#f3f6fb]">
            Publications
          </a>
          <a href="#experience" className="transition-colors hover:text-[#f3f6fb]">
            Experience
          </a>
          <a href="#contact" className="transition-colors hover:text-[#f3f6fb]">
            Contact
          </a>
          <a
            href="#top"
            className="inline-flex items-center gap-1 text-[#b7c6de] transition-colors hover:text-[#e2b13c]"
          >
            Back to top
            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </nav>
      </div>
    </footer>
  );
}
