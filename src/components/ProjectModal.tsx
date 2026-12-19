import { useEffect } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight, X } from 'lucide-react';
import type { Project } from '../types/portfolio';
import { MediaFrame } from './MediaFrame';

interface ProjectModalProps {
  project: Project;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
}

export function ProjectModal({ project, onClose, onPrev, onNext }: ProjectModalProps) {
  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
      if (event.key === 'ArrowLeft') onPrev();
      if (event.key === 'ArrowRight') onNext();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [onClose, onPrev, onNext]);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#050505]/85 p-4 backdrop-blur-sm md:p-8"
      onClick={onClose}
    >
      <div
        className="animate-modal-enter relative flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-[#232329] bg-[#111114]"
        onClick={(event) => event.stopPropagation()}
      >
        {/* Top bar */}
        <div className="flex items-center justify-between gap-4 border-b border-[#232329] px-6 py-4">
          <div className="flex items-center gap-2 text-xs text-[#8e8e9a] tabular-nums truncate">
            <span>{project.category}</span>
            <span aria-hidden="true">·</span>
            <span>{project.year}</span>
            <span aria-hidden="true">·</span>
            <span className="truncate">{project.role}</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close case study"
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-md border border-[#232329] text-[#a8a8b3] transition-colors hover:border-[#32323b] hover:text-[#f4f4f5] cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Scrollable body */}
        <div className="overflow-y-auto">
          <MediaFrame
            src={project.image}
            alt={project.imageAlt}
            aspectClass="aspect-[16/9]"
            fallbackTitle={project.title}
            eager
          />

          <div className="space-y-8 p-6 md:p-10">
            <div className="space-y-3">
              <h2
                id="project-modal-title"
                className="font-display text-2xl font-semibold tracking-tight text-[#f4f4f5] md:text-4xl"
              >
                {project.title}
              </h2>
              <p className="text-base text-[#a8a8b3]">{project.tagline}</p>
            </div>

            {/* Key outcomes row */}
            <div className="grid grid-cols-3 gap-6 border-y border-[#232329] py-6">
              {project.metrics.map((metric) => (
                <div key={metric.label} className="space-y-1">
                  <p className="font-display tabular-nums text-xl font-semibold text-[#f4f4f5] md:text-2xl">
                    {metric.value}
                  </p>
                  <p className="text-xs text-[#8e8e9a]">{metric.label}</p>
                </div>
              ))}
            </div>

            <div className="space-y-4">
              <h3 className="font-display text-lg font-semibold text-[#f4f4f5]">
                Overview
              </h3>
              <p className="max-w-[68ch] text-sm leading-[1.7] text-[#a8a8b3] md:text-[15px]">
                {project.overview}
              </p>
            </div>

            <div className="space-y-4">
              <h3 className="font-display text-lg font-semibold text-[#f4f4f5]">
                Engineering highlights
              </h3>
              <ul className="space-y-3">
                {project.highlights.map((item) => (
                  <li
                    key={item}
                    className="flex gap-3 text-sm leading-relaxed text-[#a8a8b3] md:text-[15px]"
                  >
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#e5a93b]" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-2 border-t border-[#232329] pt-6">
              <h3 className="text-xs font-medium text-[#8e8e9a]">Technology</h3>
              <p className="text-sm text-[#d4d4d8]">{project.stack.join(' · ')}</p>
            </div>

            {/* Action links */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              {project.liveUrl ? (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-10 items-center gap-1.5 rounded-md bg-[#f4f4f5] px-4 py-2 text-xs font-semibold text-[#09090b] transition-colors hover:bg-[#e5a93b]"
                >
                  Visit live site
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              ) : null}
              {project.repoUrl ? (
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-10 items-center gap-1.5 rounded-md border border-[#32323b] px-4 py-2 text-xs font-medium text-[#f4f4f5] transition-colors hover:border-[#e5a93b] hover:text-[#e5a93b]"
                >
                  View source on GitHub
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              ) : null}
            </div>
          </div>
        </div>

        {/* Footer navigation */}
        <div className="flex items-center justify-between border-t border-[#232329] bg-[#0e0e11] px-6 py-3.5">
          <button
            type="button"
            onClick={onPrev}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[#a8a8b3] transition-colors hover:text-[#f4f4f5] cursor-pointer"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            Previous project
          </button>
          <button
            type="button"
            onClick={onNext}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[#a8a8b3] transition-colors hover:text-[#f4f4f5] cursor-pointer"
          >
            Next project
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}
