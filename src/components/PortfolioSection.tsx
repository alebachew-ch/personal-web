import { useMemo, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { PROJECTS } from '../data/projects';
import type { Project, ProjectCategory } from '../types/portfolio';
import { MediaFrame } from './MediaFrame';

const CATEGORIES: ProjectCategory[] = ['All', 'Full-Stack', 'Design Systems', 'Open Source'];

interface PortfolioSectionProps {
  onSelectProject: (project: Project) => void;
}

export function PortfolioSection({ onSelectProject }: PortfolioSectionProps) {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('All');

  const filteredProjects = useMemo(() => {
    if (activeCategory === 'All') return PROJECTS;
    return PROJECTS.filter((project) => project.category === activeCategory);
  }, [activeCategory]);

  const showBentoLayout = activeCategory === 'All' && filteredProjects.length === 4;

  return (
    <section
      id="work"
      className="border-t border-[#232329] py-20 md:py-28"
    >
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        {/* Section Header + Interactive Filter Segmented Control */}
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="space-y-3">
            <h2 className="font-display text-3xl font-semibold tracking-tight text-[#f4f4f5] md:text-4xl">
              Selected work
            </h2>
            <p className="max-w-xl text-sm leading-relaxed text-[#a8a8b3] md:text-base">
              Recent products, design systems, and open-source tools crafted for clarity and speed.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter projects by discipline"
            className="inline-flex w-fit max-w-full flex-wrap items-center gap-1 rounded-lg bg-[#111114] p-1 border border-[#232329]"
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
                      ? 'bg-[#f4f4f5] text-[#09090b]'
                      : 'text-[#a8a8b3] hover:text-[#f4f4f5]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Dynamic Bento Grid */}
        {showBentoLayout ? (
          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
            {/* Row 1: Featured wide card */}
            <article className="md:col-span-2">
              <button
                type="button"
                onClick={() => onSelectProject(filteredProjects[0])}
                className="group grid w-full grid-cols-1 overflow-hidden rounded-2xl border border-[#232329] bg-[#111114] text-left transition-colors duration-200 hover:border-[#32323b] md:grid-cols-12 cursor-pointer"
              >
                <div className="md:col-span-7">
                  <MediaFrame
                    src={filteredProjects[0].image}
                    alt={filteredProjects[0].imageAlt}
                    aspectClass="aspect-[16/10] md:aspect-auto md:h-full md:min-h-[340px]"
                    imgClassName="group-hover:scale-[1.025]"
                    fallbackTitle={filteredProjects[0].title}
                  />
                </div>
                <div className="flex flex-col justify-between gap-8 p-6 md:col-span-5 md:p-8">
                  <div className="space-y-4">
                    <div className="flex items-center gap-2 text-xs text-[#8e8e9a] tabular-nums">
                      <span>{filteredProjects[0].category}</span>
                      <span aria-hidden="true">·</span>
                      <span>{filteredProjects[0].year}</span>
                      <span aria-hidden="true">·</span>
                      <span>Featured</span>
                    </div>
                    <h3 className="font-display text-2xl font-semibold tracking-tight text-[#f4f4f5] md:text-[28px]">
                      {filteredProjects[0].title}
                    </h3>
                    <p className="text-sm leading-relaxed text-[#a8a8b3] md:text-[15px]">
                      {filteredProjects[0].summary}
                    </p>
                  </div>

                  <div className="space-y-5">
                    <p className="text-xs text-[#8e8e9a]">
                      {filteredProjects[0].stack.slice(0, 4).join(' · ')}
                    </p>
                    <span className="inline-flex items-center gap-1.5 text-sm font-medium text-[#f4f4f5] transition-colors group-hover:text-[#e5a93b]">
                      Read case study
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
            {filteredProjects.slice(1, 3).map((project) => (
              <article key={project.id} className="flex">
                <button
                  type="button"
                  onClick={() => onSelectProject(project)}
                  className="group flex w-full flex-col overflow-hidden rounded-2xl border border-[#232329] bg-[#111114] text-left transition-colors duration-200 hover:border-[#32323b] cursor-pointer"
                >
                  <MediaFrame
                    src={project.image}
                    alt={project.imageAlt}
                    aspectClass="aspect-[4/3]"
                    imgClassName="group-hover:scale-[1.025]"
                    fallbackTitle={project.title}
                  />
                  <div className="flex flex-1 flex-col justify-between gap-6 p-6 md:p-7">
                    <div className="space-y-3">
                      <div className="flex items-center gap-2 text-xs text-[#8e8e9a] tabular-nums">
                        <span>{project.category}</span>
                        <span aria-hidden="true">·</span>
                        <span>{project.year}</span>
                      </div>
                      <h3 className="font-display text-xl font-semibold tracking-tight text-[#f4f4f5] md:text-2xl">
                        {project.title}
                      </h3>
                      <p className="text-sm leading-relaxed text-[#a8a8b3]">
                        {project.summary}
                      </p>
                    </div>
                    <div className="flex items-center justify-between gap-4 border-t border-[#232329] pt-4 text-xs text-[#8e8e9a]">
                      <span className="truncate">{project.stack.slice(0, 3).join(' · ')}</span>
                      <ArrowUpRight
                        className="h-4 w-4 shrink-0 text-[#a8a8b3] transition-all duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#e5a93b]"
                        aria-hidden="true"
                      />
                    </div>
                  </div>
                </button>
              </article>
            ))}

            {/* Row 3: Horizontal architectural showcase */}
            <article className="md:col-span-2">
              <button
                type="button"
                onClick={() => onSelectProject(filteredProjects[3])}
                className="group grid w-full grid-cols-1 overflow-hidden rounded-2xl border border-[#232329] bg-[#111114] text-left transition-colors duration-200 hover:border-[#32323b] md:grid-cols-12 cursor-pointer"
              >
                <div className="flex flex-col justify-between gap-8 p-6 md:order-1 md:col-span-6 md:p-8">
                  <div className="space-y-3">
                    <div className="flex items-center gap-2 text-xs text-[#8e8e9a] tabular-nums">
                      <span>{filteredProjects[3].category}</span>
                      <span aria-hidden="true">·</span>
                      <span>{filteredProjects[3].year}</span>
                      <span aria-hidden="true">·</span>
                      <span>{filteredProjects[3].role}</span>
                    </div>
                    <h3 className="font-display text-2xl font-semibold tracking-tight text-[#f4f4f5]">
                      {filteredProjects[3].title}
                    </h3>
                    <p className="text-sm leading-relaxed text-[#a8a8b3] md:text-[15px]">
                      {filteredProjects[3].summary}
                    </p>
                  </div>
                  <div className="flex items-center justify-between gap-4 border-t border-[#232329] pt-4">
                    <span className="text-xs text-[#8e8e9a]">
                      {filteredProjects[3].stack.join(' · ')}
                    </span>
                    <ArrowUpRight
                      className="h-4 w-4 shrink-0 text-[#a8a8b3] transition-all duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#e5a93b]"
                      aria-hidden="true"
                    />
                  </div>
                </div>
                <div className="md:order-2 md:col-span-6">
                  <MediaFrame
                    src={filteredProjects[3].image}
                    alt={filteredProjects[3].imageAlt}
                    aspectClass="aspect-[16/10] md:aspect-auto md:h-full md:min-h-[260px]"
                    imgClassName="group-hover:scale-[1.025]"
                    fallbackTitle={filteredProjects[3].title}
                  />
                </div>
              </button>
            </article>
          </div>
        ) : (
          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
            {filteredProjects.map((project) => (
              <article key={project.id} className="flex">
                <button
                  type="button"
                  onClick={() => onSelectProject(project)}
                  className="group flex w-full flex-col overflow-hidden rounded-2xl border border-[#232329] bg-[#111114] text-left transition-colors duration-200 hover:border-[#32323b] cursor-pointer"
                >
                  <MediaFrame
                    src={project.image}
                    alt={project.imageAlt}
                    aspectClass="aspect-[4/3]"
                    imgClassName="group-hover:scale-[1.025]"
                    fallbackTitle={project.title}
                  />
                  <div className="flex flex-1 flex-col justify-between gap-6 p-6">
                    <div className="space-y-3">
                      <div className="flex items-center gap-2 text-xs text-[#8e8e9a] tabular-nums">
                        <span>{project.category}</span>
                        <span aria-hidden="true">·</span>
                        <span>{project.year}</span>
                      </div>
                      <h3 className="font-display text-xl font-semibold tracking-tight text-[#f4f4f5]">
                        {project.title}
                      </h3>
                      <p className="text-sm leading-relaxed text-[#a8a8b3]">
                        {project.summary}
                      </p>
                    </div>
                    <div className="flex items-center justify-between gap-4 border-t border-[#232329] pt-4 text-xs text-[#8e8e9a]">
                      <span className="truncate">{project.stack.slice(0, 3).join(' · ')}</span>
                      <ArrowUpRight
                        className="h-4 w-4 shrink-0 text-[#a8a8b3] transition-all duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#e5a93b]"
                        aria-hidden="true"
                      />
                    </div>
                  </div>
                </button>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
