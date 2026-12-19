import { ArrowDownRight, ArrowRight, Download } from 'lucide-react';
import { PROFILE } from '../data/profile';
import { MediaFrame } from './MediaFrame';

export function Hero() {
  return (
    <section
      id="top"
      className="mx-auto max-w-6xl px-6 pb-16 pt-10 md:px-10 md:pb-24 md:pt-16"
    >
      <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
        <div className="flex flex-col justify-between gap-10 lg:col-span-7 lg:py-4">
          <div className="space-y-6">
            <p className="text-sm text-[#b7c6de]">
              {PROFILE.role}
              <span className="mx-2 text-[#456799]" aria-hidden="true">
                ·
              </span>
              <span className="text-[#8fa6c9]">{PROFILE.location}</span>
            </p>

            <h1 className="font-display max-w-2xl text-[clamp(2.25rem,4.3vw,3.75rem)] font-semibold leading-[1.06] tracking-[-0.03em] text-[#f3f6fb]">
              {PROFILE.headline}
            </h1>

            <p className="max-w-xl text-base leading-[1.68] text-[#b7c6de] md:text-[17px]">
              {PROFILE.lead}
            </p>
          </div>

          <div className="space-y-6">
            <div className="flex flex-wrap items-center gap-6">
              <a
                href="#portfolio"
                className="group inline-flex min-h-11 items-center gap-2 whitespace-nowrap rounded-md bg-[#e2b13c] px-5 py-2.5 text-sm font-semibold text-[#071226] transition-colors duration-150 hover:bg-[#f0c454]"
              >
                View portfolio
                <ArrowDownRight
                  className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                  aria-hidden="true"
                />
              </a>

              <a
                href="#publications"
                className="group inline-flex min-h-11 items-center gap-1.5 whitespace-nowrap text-sm font-medium text-[#d7e2f2] transition-colors duration-150 hover:text-[#e2b13c]"
              >
                Publications &amp; research
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </a>
            </div>

            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-[#8fa6c9]">
              {PROFILE.cvDownloads.map((cv) => (
                <a
                  key={cv.href}
                  href={cv.href}
                  download={cv.filename}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 transition-colors hover:text-[#e2b13c]"
                >
                  <Download className="h-3.5 w-3.5" aria-hidden="true" />
                  {cv.label}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="lg:col-span-5">
          <MediaFrame
            src={PROFILE.heroImage}
            alt={PROFILE.heroImageAlt}
            eager
            aspectClass="aspect-[4/3] sm:aspect-[3/2] lg:aspect-auto lg:h-full lg:min-h-[420px]"
            className="rounded-xl border border-[#1e3a63]"
            fallbackTitle={PROFILE.fullName}
          />
        </div>
      </div>

      <div className="mt-14 grid grid-cols-2 gap-x-8 gap-y-6 border-t border-[#1e3a63] pt-8 md:mt-20 md:grid-cols-4">
        {PROFILE.stats.map((stat) => (
          <div key={stat.label} className="space-y-1">
            <p className="font-display tabular-nums text-2xl font-semibold tracking-tight text-[#e2b13c] md:text-3xl">
              {stat.value}
            </p>
            <p className="text-xs leading-relaxed text-[#8fa6c9] md:text-sm">
              {stat.label}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
