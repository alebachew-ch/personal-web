import { useMemo, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { PROJECTS } from '../data/projects';
import type { Project, ProjectCategory } from '../types/portfolio';
import { MediaFrame } from './MediaFrame';

const CATEGORIES: ProjectCategory[] = ['All', 'Enterprise', 'Academic & Innovation', 'In Progress'];

interface PortfolioSectionProps {
  onSelectProject: (project: Project) => void;
}

export function PortfolioSection({ onSelectProject }: PortfolioSectionProps) {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('All');

  const filteredProjects = useMemo(() => {
    if (activeCategory === 'All') return PROJECTS;
    if (activeCategory === 'In Progress') {
      return PROJECTS.filter((project) => Boolean(project.inProgress));
    }
    return PROJECTS.filter((project) => project.category === activeCategory);
  }, [activeCategory]);

  const visualProjects = useMemo(
    () => filteredProjects.filter((project) => Boolean(project.image)),
    [filteredProjects],
  );
  const listedProjects = useMemo(
    () => filteredProjects.filter((project) => !project.image),
    [filteredProjects],
  );

  const showBentoLayout = activeCategory === 'All' && visualProjects.length === 4;

  return (
    <section
      id="portfolio"
      className="border-t border-[#1e3a63] py-20 md:py-28"
    >
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="space-y-3">
            <h2 className="font-display text-3xl font-semibold tracking-tight text-[#f3f6fb] md:text-4xl">
              Portfolio &amp; Projects
            </h2>
            <p className="max-w-xl text-sm leading-relaxed text-[#b7c6de] md:text-base">
              Enterprise delivery, digital transformation, and institutional initiatives documented in the CVs.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter projects"
            className="inline-flex w-fit max-w-full flex-wrap items-center gap-1 rounded-lg border border-[#1e3a63] bg-[#0d1e3a] p-1"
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
        </div>

        {/* Visual Bento Grid for Featured Projects */}
        {showBentoLayout ? (
          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
            {/* Row 1: Featured wide showcase */}
            <article className="md:col-span-2">
              <button
                type="button"
                onClick={() => onSelectProject(visualProjects[0])}
                className="group grid w-full grid-cols-1 overflow-hidden rounded-2xl border border-[#1e3a63] bg-[#0d1e3a] text-left transition-colors duration-200 hover:border-[#2d5187] md:grid-cols-12 cursor-pointer"
              >
                <div className="md:col-span-7">
                  <MediaFrame
                    src={visualProjects[0].image || ''}
                    alt={visualProjects[0].imageAlt || visualProjects[0].title}
                    aspectClass="aspect-[16/10] md:aspect-auto md:h-full md:min-h-[340px]"
                    imgClassName="group-hover:scale-[1.025]"
                    fallbackTitle={visualProjects[0].title}
                  />
                </div>
                <div className="flex flex-col justify-between gap-8 p-6 md:col-span-5 md:p-8">
                  <div className="space-y-4">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-[#8fa6c9] tabular-nums">
                      <span>{visualProjects[0].organization}</span>
                      <span aria-hidden="true">·</span>
                      <span>{visualProjects[0].status}</span>
                    </div>
                    <h3 className="font-display text-2xl font-semibold tracking-tight text-[#f3f6fb] md:text-[28px]">
                      {visualProjects[0].title}
                    </h3>
                    <p className="text-sm leading-relaxed text-[#b7c6de] md:text-[15px]">
                      {visualProjects[0].summary}
                    </p>
                  </div>

                  <div className="space-y-5">
                    <p className="text-xs text-[#8fa6c9]">
                      {visualProjects[0].role}
                    </p>
                    <span className="inline-flex items-center gap-1.5 text-sm font-medium text-[#f3f6fb] transition-colors group-hover:text-[#e2b13c]">
                      View project details
                      <ArrowUpRight
                        className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        aria-hidden="true"
                      />
                    </span>
                  </div>
                </div>
              </button>
            </article>

            {/* Row 2: Two balanced compact cards */}
            {visualProjects.slice(1, 3).map((project) => (
              <article key={project.id} className="flex">
                <button
                  type="button"
                  onClick={() => onSelectProject(project)}
                  className="group flex w-full flex-col overflow-hidden rounded-2xl border border-[#1e3a63] bg-[#0d1e3a] text-left transition-colors duration-200 hover:border-[#2d5187] cursor-pointer"
                >
                  <MediaFrame
                    src={project.image || ''}
                    alt={project.imageAlt || project.title}
                    aspectClass="aspect-[4/3]"
                    imgClassName="group-hover:scale-[1.025]"
                    fallbackTitle={project.title}
                  />
                  <div className="flex flex-1 flex-col justify-between gap-6 p-6 md:p-7">
                    <div className="space-y-3">
                      <div className="flex flex-wrap items-center gap-2 text-xs text-[#8fa6c9] tabular-nums">
                        <span>{project.organization}</span>
                        <span aria-hidden="true">·</span>
                        <span>{project.status}</span>
                      </div>
                      <h3 className="font-display text-xl font-semibold tracking-tight text-[#f3f6fb] md:text-2xl">
                        {project.title}
                      </h3>
                      <p className="text-sm leading-relaxed text-[#b7c6de]">
                        {project.summary}
                      </p>
                    </div>
                    <div className="flex items-center justify-between gap-4 border-t border-[#1e3a63] pt-4 text-xs text-[#8fa6c9]">
                      <span className="truncate">{project.role}</span>
                      <ArrowUpRight
                        className="h-4 w-4 shrink-0 text-[#b7c6de] transition-all duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#e2b13c]"
                        aria-hidden="true"
                      />
                    </div>
                  </div>
                </button>
              </article>
            ))}

            {/* Row 3: Wide horizontal split */}
            <article className="md:col-span-2">
              <button
                type="button"
                onClick={() => onSelectProject(visualProjects[3])}
                className="group grid w-full grid-cols-1 overflow-hidden rounded-2xl border border-[#1e3a63] bg-[#0d1e3a] text-left transition-colors duration-200 hover:border-[#2d5187] md:grid-cols-12 cursor-pointer"
              >
                <div className="flex flex-col justify-between gap-8 p-6 md:order-1 md:col-span-6 md:p-8">
                  <div className="space-y-3">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-[#8fa6c9] tabular-nums">
                      <span>{visualProjects[3].organization}</span>
                      <span aria-hidden="true">·</span>
                      <span>{visualProjects[3].status}</span>
                    </div>
                    <h3 className="font-display text-2xl font-semibold tracking-tight text-[#f3f6fb]">
                      {visualProjects[3].title}
                    </h3>
                    <p className="text-sm leading-relaxed text-[#b7c6de] md:text-[15px]">
                      {visualProjects[3].summary}
                    </p>
                  </div>
                  <div className="flex items-center justify-between gap-4 border-t border-[#1e3a63] pt-4">
                    <span className="text-xs text-[#8fa6c9]">
                      {visualProjects[3].role}
                    </span>
                    <ArrowUpRight
                      className="h-4 w-4 shrink-0 text-[#b7c6de] transition-all duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#e2b13c]"
                      aria-hidden="true"
                    />
                  </div>
                </div>
                <div className="md:order-2 md:col-span-6">
                  <MediaFrame
                    src={visualProjects[3].image || ''}
                    alt={visualProjects[3].imageAlt || visualProjects[3].title}
                    aspectClass="aspect-[16/10] md:aspect-auto md:h-full md:min-h-[260px]"
                    imgClassName="group-hover:scale-[1.025]"
                    fallbackTitle={visualProjects[3].title}
                  />
                </div>
              </button>
            </article>
          </div>
        ) : visualProjects.length > 0 ? (
          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
            {visualProjects.map((project) => (
              <article key={project.id} className="flex">
                <button
                  type="button"
                  onClick={() => onSelectProject(project)}
                  className="group flex w-full flex-col overflow-hidden rounded-2xl border border-[#1e3a63] bg-[#0d1e3a] text-left transition-colors duration-200 hover:border-[#2d5187] cursor-pointer"
                >
                  <MediaFrame
                    src={project.image || ''}
                    alt={project.imageAlt || project.title}
                    aspectClass="aspect-[4/3]"
                    imgClassName="group-hover:scale-[1.025]"
                    fallbackTitle={project.title}
                  />
                  <div className="flex flex-1 flex-col justify-between gap-6 p-6">
                    <div className="space-y-3">
                      <div className="flex flex-wrap items-center gap-2 text-xs text-[#8fa6c9] tabular-nums">
                        <span>{project.organization}</span>
                        <span aria-hidden="true">·</span>
                        <span>{project.status}</span>
                      </div>
                      <h3 className="font-display text-xl font-semibold tracking-tight text-[#f3f6fb]">
                        {project.title}
                      </h3>
                      <p className="text-sm leading-relaxed text-[#b7c6de]">
                        {project.summary}
                      </p>
                    </div>
                    <div className="flex items-center justify-between gap-4 border-t border-[#1e3a63] pt-4 text-xs text-[#8fa6c9]">
                      <span className="truncate">{project.role}</span>
                      <ArrowUpRight
                        className="h-4 w-4 shrink-0 text-[#b7c6de] transition-all duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#e2b13c]"
                        aria-hidden="true"
                      />
                    </div>
                  </div>
                </button>
              </article>
            ))}
          </div>
        ) : null}

        {/* Hairline-divided editorial rows for remaining projects */}
        {listedProjects.length > 0 ? (
          <div className="mt-12">
            {visualProjects.length > 0 ? (
              <h3 className="font-display mb-4 text-lg font-semibold text-[#f3f6fb]">
                Additional Delivery &amp; Institutional Projects
              </h3>
            ) : null}
            <div className="border-t border-[#1e3a63]">
              {listedProjects.map((project) => (
                <article key={project.id} className="border-b border-[#1e3a63]">
                  <button
                    type="button"
                    onClick={() => onSelectProject(project)}
                    className="group grid w-full grid-cols-1 gap-3 py-6 text-left md:grid-cols-12 md:items-baseline md:gap-8 cursor-pointer"
                  >
                    <p className="font-mono tabular-nums text-xs text-[#8fa6c9] md:col-span-3">
                      {project.period}
                    </p>
                    <div className="space-y-1.5 md:col-span-6">
                      <h4 className="font-display text-lg font-semibold text-[#f3f6fb] transition-colors group-hover:text-[#e2b13c]">
                        {project.title}
                      </h4>
                      <p className="text-sm leading-relaxed text-[#b7c6de]">
                        {project.summary}
                      </p>
                    </div>
                    <div className="flex items-center justify-between gap-3 text-xs text-[#8fa6c9] md:col-span-3 md:justify-end">
                      <span className="truncate">{project.status}</span>
                      <ArrowUpRight
                        className="h-4 w-4 shrink-0 text-[#8fa6c9] transition-all duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#e2b13c]"
                        aria-hidden="true"
                      />
                    </div>
                  </button>
                </article>
              ))}
            </div>
          </div>
        ) : null}
      </div>
    </section>
  );
}
