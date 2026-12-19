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
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#050d1c]/85 p-4 backdrop-blur-sm md:p-8"
      onClick={onClose}
    >
      <div
        className="animate-modal-enter relative flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl border border-[#1e3a63] bg-[#0d1e3a]"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-4 border-b border-[#1e3a63] px-6 py-4">
          <div className="flex items-center gap-2 text-xs text-[#8fa6c9] tabular-nums truncate">
            <span>{project.category}</span>
            <span aria-hidden="true">·</span>
            <span>{project.status}</span>
            <span aria-hidden="true">·</span>
            <span className="truncate">{project.period}</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-md border border-[#1e3a63] text-[#b7c6de] transition-colors hover:border-[#2d5187] hover:text-[#f3f6fb] cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="overflow-y-auto">
          {project.image ? (
            <MediaFrame
              src={project.image}
              alt={project.imageAlt || project.title}
              aspectClass="aspect-[16/9]"
              fallbackTitle={project.title}
              eager
            />
          ) : null}

          <div className="space-y-8 p-6 md:p-10">
            <div className="space-y-3">
              <p className="text-xs text-[#e2b13c]">{project.organization}</p>
              <h2
                id="project-modal-title"
                className="font-display text-2xl font-semibold tracking-tight text-[#f3f6fb] md:text-3xl"
              >
                {project.title}
              </h2>
              <p className="text-sm leading-relaxed text-[#b7c6de] md:text-base">
                {project.summary}
              </p>
            </div>

            <div className="grid grid-cols-1 gap-4 border-y border-[#1e3a63] py-5 sm:grid-cols-3">
              <div className="space-y-1">
                <p className="text-xs text-[#8fa6c9]">Role</p>
                <p className="text-sm text-[#f3f6fb]">{project.role}</p>
              </div>
              <div className="space-y-1">
                <p className="text-xs text-[#8fa6c9]">Status</p>
                <p className="text-sm text-[#f3f6fb]">{project.status}</p>
              </div>
              <div className="space-y-1">
                <p className="text-xs text-[#8fa6c9]">Timeline</p>
                <p className="font-mono tabular-nums text-sm text-[#f3f6fb]">{project.period}</p>
              </div>
            </div>

            <div className="space-y-4">
              <h3 className="font-display text-lg font-semibold text-[#f3f6fb]">
                Key responsibilities &amp; outcomes
              </h3>
              <ul className="space-y-3">
                {project.highlights.map((item) => (
                  <li
                    key={item}
                    className="flex gap-3 text-sm leading-relaxed text-[#b7c6de] md:text-[15px]"
                  >
                    <span
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#e2b13c]"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {project.links && project.links.length > 0 ? (
              <div className="space-y-3 border-t border-[#1e3a63] pt-6">
                <p className="text-xs text-[#8fa6c9]">Referenced live platforms</p>
                <div className="flex flex-wrap items-center gap-3">
                  {project.links.map((link) => (
                    <a
                      key={link.url}
                      href={link.url}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex min-h-9 items-center gap-1.5 rounded-md border border-[#2d5187] px-3.5 py-2 text-xs font-medium text-[#f3f6fb] transition-colors hover:border-[#e2b13c] hover:text-[#e2b13c]"
                    >
                      {link.label}
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  ))}
                </div>
              </div>
            ) : null}
          </div>
        </div>

        <div className="flex items-center justify-between border-t border-[#1e3a63] bg-[#09172e] px-6 py-3.5">
          <button
            type="button"
            onClick={onPrev}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[#b7c6de] transition-colors hover:text-[#f3f6fb] cursor-pointer"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            Previous project
          </button>
          <button
            type="button"
            onClick={onNext}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[#b7c6de] transition-colors hover:text-[#f3f6fb] cursor-pointer"
          >
            Next project
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}
