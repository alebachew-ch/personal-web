import { ArrowUp } from 'lucide-react';
import { PROFILE } from '../data/profile';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-[#232329] py-10">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-6 md:flex-row md:items-center md:justify-between md:px-10">
        <p className="text-xs text-[#8e8e9a] tabular-nums">
          © {year} {PROFILE.brand}
          <span className="mx-2" aria-hidden="true">
            ·
          </span>
          Built with React &amp; Tailwind CSS
        </p>

        <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-6 text-xs text-[#8e8e9a]">
          <a href="#work" className="transition-colors hover:text-[#f4f4f5]">
            Work
          </a>
          <a href="#writing" className="transition-colors hover:text-[#f4f4f5]">
            Writing
          </a>
          <a href="#about" className="transition-colors hover:text-[#f4f4f5]">
            About
          </a>
          <a href="#contact" className="transition-colors hover:text-[#f4f4f5]">
            Contact
          </a>
          <a
            href="#top"
            className="inline-flex items-center gap-1 text-[#a8a8b3] transition-colors hover:text-[#e5a93b]"
          >
            Back to top
            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </nav>
      </div>
    </footer>
  );
}
