import { ArrowDownRight, ArrowRight } from 'lucide-react';
import { PROFILE } from '../data/profile';
import { MediaFrame } from './MediaFrame';

export function Hero() {
  return (
    <section
      id="top"
      className="mx-auto max-w-6xl px-6 pb-16 pt-10 md:px-10 md:pb-24 md:pt-16"
    >
      <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
        {/* Typographic focal column */}
        <div className="flex flex-col justify-between gap-10 lg:col-span-7 lg:py-4">
          <div className="space-y-6">
            <p className="text-sm text-[#a8a8b3]">
              {PROFILE.role}
              <span className="mx-2 text-[#52525b]" aria-hidden="true">
                ·
              </span>
              <span className="text-[#8e8e9a]">{PROFILE.location}</span>
            </p>

            <h1 className="font-display max-w-2xl text-[clamp(2.35rem,4.6vw,4rem)] font-semibold leading-[1.06] tracking-[-0.03em] text-[#f4f4f5]">
              {PROFILE.headline}
            </h1>

            <p className="max-w-xl text-base leading-[1.68] text-[#a8a8b3] md:text-[17px]">
              {PROFILE.lead}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-6">
            <a
              href="#work"
              className="group inline-flex min-h-11 items-center gap-2 whitespace-nowrap rounded-md bg-[#f4f4f5] px-5 py-2.5 text-sm font-semibold text-[#09090b] transition-colors duration-150 hover:bg-[#e5a93b]"
            >
              View selected work
              <ArrowDownRight
                className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                aria-hidden="true"
              />
            </a>

            <a
              href="#writing"
              className="group inline-flex min-h-11 items-center gap-1.5 whitespace-nowrap text-sm font-medium text-[#d4d4d8] transition-colors duration-150 hover:text-[#e5a93b]"
            >
              Read the journal
              <ArrowRight
                className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </a>
          </div>
        </div>

        {/* Visual studio portrait column */}
        <div className="lg:col-span-5">
          <MediaFrame
            src={PROFILE.heroImage}
            alt={PROFILE.heroImageAlt}
            eager
            aspectClass="aspect-[4/3] sm:aspect-[3/2] lg:aspect-auto lg:h-full lg:min-h-[420px]"
            className="rounded-xl border border-[#232329]"
            fallbackTitle="Minimal studio workspace"
          />
        </div>
      </div>

      {/* Full-width hairline metrics row below the hero split */}
      <div className="mt-14 grid grid-cols-2 gap-x-8 gap-y-6 border-t border-[#232329] pt-8 md:mt-20 md:grid-cols-4">
        {PROFILE.stats.map((stat) => (
          <div key={stat.label} className="space-y-1">
            <p className="font-display tabular-nums text-2xl font-semibold tracking-tight text-[#f4f4f5] md:text-3xl">
              {stat.value}
            </p>
            <p className="text-xs leading-relaxed text-[#8e8e9a] md:text-sm">
              {stat.label}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
