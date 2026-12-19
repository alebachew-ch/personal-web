import { useMemo, useState } from 'react';
import { ArrowUpRight, Search, X } from 'lucide-react';
import { PUBLICATIONS } from '../data/posts';
import { THESES } from '../data/profile';
import type { Publication, PublicationCategory } from '../types/portfolio';

const CATEGORIES: PublicationCategory[] = [
  'All',
  'Journal Articles',
  'Books & Chapters',
  'Conferences',
  'Research Grants',
];

interface BlogSectionProps {
  onSelectPublication: (publication: Publication) => void;
}

export function BlogSection({ onSelectPublication }: BlogSectionProps) {
  const [activeCategory, setActiveCategory] = useState<PublicationCategory>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [showTheses, setShowTheses] = useState(false);

  const filteredPublications = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return PUBLICATIONS.filter((pub) => {
      const matchesCategory = activeCategory === 'All' || pub.category === activeCategory;
      const matchesQuery =
        !query ||
        pub.title.toLowerCase().includes(query) ||
        pub.venue.toLowerCase().includes(query) ||
        pub.authors.toLowerCase().includes(query) ||
        pub.year.toLowerCase().includes(query);
      return matchesCategory && matchesQuery;
    });
  }, [activeCategory, searchQuery]);

  return (
    <section
      id="publications"
      className="border-t border-[#1e3a63] py-20 md:py-28"
    >
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="space-y-3">
            <h2 className="font-display text-3xl font-semibold tracking-tight text-[#f3f6fb] md:text-4xl">
              Publications &amp; Research
            </h2>
            <p className="max-w-xl text-sm leading-relaxed text-[#b7c6de] md:text-base">
              Journal articles, book &amp; chapter, conference papers, and university-funded research grants.
            </p>
            <div className="flex flex-wrap items-center gap-4 text-xs text-[#8fa6c9]">
              <a
                href="https://scholar.google.com/citations?user=jAvGSHQAAAAJ&hl=en"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 transition-colors hover:text-[#e2b13c]"
              >
                Google Scholar
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
              <span aria-hidden="true">·</span>
              <a
                href="https://orcid.org/0000-0003-2668-6509"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 transition-colors hover:text-[#e2b13c]"
              >
                ORCID 0000-0003-2668-6509
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="relative w-full md:w-72">
            <Search
              className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#8fa6c9]"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(event) => setSearchQuery(event.target.value)}
              placeholder="Search titles or journals..."
              aria-label="Search publications"
              className="h-10 w-full rounded-md border border-[#1e3a63] bg-[#0d1e3a] pl-9 pr-9 text-sm text-[#f3f6fb] placeholder:text-[#8fa6c9] transition-colors focus:border-[#e2b13c] focus:outline-none"
            />
            {searchQuery ? (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Clear search"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded p-1 text-[#8fa6c9] hover:text-[#f3f6fb] cursor-pointer"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            ) : null}
          </div>
        </div>

        {/* Filter bar */}
        <div
          role="tablist"
          aria-label="Filter publications"
          className="mt-8 inline-flex w-fit max-w-full flex-wrap items-center gap-1 rounded-lg border border-[#1e3a63] bg-[#0d1e3a] p-1"
        >
          {CATEGORIES.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                role="tab"
                type="button"
                aria-selected={isActive}
                onClick={() => setActiveCategory(category)}
                className={`whitespace-nowrap shrink-0 rounded-md px-3.5 py-2 text-xs font-medium transition-colors duration-150 cursor-pointer min-h-9 ${
                  isActive
                    ? 'bg-[#e2b13c] text-[#071226]'
                    : 'text-[#b7c6de] hover:text-[#f3f6fb]'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Hairline-divided publication index */}
        <div className="mt-10 border-t border-[#1e3a63]">
          {filteredPublications.length === 0 ? (
            <div className="py-16 text-center">
              <p className="text-sm text-[#b7c6de]">No publications match your current filter.</p>
              <button
                type="button"
                onClick={() => {
                  setActiveCategory('All');
                  setSearchQuery('');
                }}
                className="mt-3 text-sm font-medium text-[#e2b13c] underline underline-offset-4 hover:text-[#f0c454] cursor-pointer"
              >
                Reset filters
              </button>
            </div>
          ) : (
            filteredPublications.map((pub) => (
              <article key={pub.id} className="border-b border-[#1e3a63]">
                <button
                  type="button"
                  onClick={() => onSelectPublication(pub)}
                  className="group grid w-full grid-cols-1 gap-3 py-6 text-left transition-colors duration-150 md:grid-cols-12 md:items-baseline md:gap-8 cursor-pointer"
                >
                  <span className="font-mono tabular-nums text-xs text-[#8fa6c9] md:col-span-2">
                    {pub.year}
                  </span>

                  <div className="space-y-1.5 md:col-span-7">
                    <h3 className="font-display text-base font-semibold leading-snug tracking-tight text-[#f3f6fb] transition-colors group-hover:text-[#e2b13c] md:text-lg">
                      {pub.title}
                    </h3>
                    <p className="text-xs leading-relaxed text-[#b7c6de] md:text-sm">
                      {pub.authors}
                      <span className="mx-1.5 text-[#456799]" aria-hidden="true">
                        ·
                      </span>
                      {pub.venue}
                    </p>
                  </div>

                  <div className="flex items-center justify-between gap-4 text-xs text-[#8fa6c9] md:col-span-3 md:justify-end">
                    <span className="whitespace-nowrap">{pub.category}</span>
                    <ArrowUpRight
                      className="h-4 w-4 shrink-0 text-[#8fa6c9] transition-all duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#e2b13c]"
                      aria-hidden="true"
                    />
                  </div>
                </button>
              </article>
            ))
          )}
        </div>

        {/* Theses Supervised & Examined (expandable to keep viewport crisp) */}
        <div className="mt-14 rounded-2xl border border-[#1e3a63] bg-[#0d1e3a] p-6 md:p-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="space-y-1">
              <h3 className="font-display text-lg font-semibold text-[#f3f6fb]">
                Thesis Supervision &amp; Examination
              </h3>
              <p className="text-xs text-[#8fa6c9] tabular-nums">
                2 MSc theses supervised · 6 MSc theses examined at Debre Berhan University (2023–2024)
              </p>
            </div>
            <button
              type="button"
              onClick={() => setShowTheses((prev) => !prev)}
              aria-expanded={showTheses}
              className="inline-flex min-h-9 w-fit items-center rounded-md border border-[#2d5187] px-4 py-2 text-xs font-medium text-[#f3f6fb] transition-colors hover:border-[#e2b13c] hover:text-[#e2b13c] cursor-pointer"
            >
              {showTheses ? 'Hide thesis list' : 'View thesis list'}
            </button>
          </div>

          {showTheses ? (
            <div className="mt-6 border-t border-[#1e3a63]">
              {THESES.map((thesis) => (
                <div
                  key={`${thesis.student}-${thesis.year}`}
                  className="grid grid-cols-1 gap-2 border-b border-[#1e3a63] py-4 last:border-b-0 sm:grid-cols-12 sm:gap-6"
                >
                  <p className="font-mono tabular-nums text-xs text-[#8fa6c9] sm:col-span-3">
                    {thesis.type} · {thesis.year}
                  </p>
                  <div className="space-y-1 sm:col-span-9">
                    <p className="text-sm leading-relaxed text-[#f3f6fb]">
                      “{thesis.title}”
                    </p>
                    <p className="text-xs text-[#8fa6c9]">
                      {thesis.student} · {thesis.institution}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          ) : null}
        </div>
      </div>
    </section>
  );
}
