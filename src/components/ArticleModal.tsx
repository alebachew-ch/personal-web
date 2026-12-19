import { useEffect, useState } from 'react';
import { ArrowRight, ArrowUpRight, Check, Copy, X } from 'lucide-react';
import type { Publication } from '../types/portfolio';

interface ArticleModalProps {
  publication: Publication;
  nextPublication: Publication | null;
  onClose: () => void;
  onSelectPublication: (publication: Publication) => void;
}

export function ArticleModal({
  publication,
  nextPublication,
  onClose,
  onSelectPublication,
}: ArticleModalProps) {
  const [copiedCitation, setCopiedCitation] = useState(false);

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [onClose]);

  const handleCopyCitation = async () => {
    try {
      await navigator.clipboard.writeText(publication.citation);
      setCopiedCitation(true);
      window.setTimeout(() => setCopiedCitation(false), 1800);
    } catch {
      setCopiedCitation(false);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="publication-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#050d1c]/85 p-4 backdrop-blur-sm md:p-8"
      onClick={onClose}
    >
      <div
        className="animate-modal-enter relative flex max-h-[90vh] w-full max-w-2xl flex-col overflow-hidden rounded-2xl border border-[#1e3a63] bg-[#0d1e3a]"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-4 border-b border-[#1e3a63] px-6 py-4">
          <div className="flex items-center gap-2 text-xs text-[#8fa6c9] tabular-nums">
            <span>{publication.category}</span>
            <span aria-hidden="true">·</span>
            <span>{publication.year}</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close publication details"
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-md border border-[#1e3a63] text-[#b7c6de] transition-colors hover:border-[#2d5187] hover:text-[#f3f6fb] cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <article className="overflow-y-auto px-6 py-8 md:px-10 md:py-10">
          <div className="space-y-6">
            <div className="space-y-3">
              <h2
                id="publication-modal-title"
                className="font-serif text-2xl font-medium leading-[1.24] tracking-[-0.02em] text-[#f3f6fb] md:text-3xl"
              >
                {publication.title}
              </h2>
              <p className="text-sm text-[#b7c6de]">
                {publication.authors}
              </p>
              <p className="text-sm text-[#8fa6c9]">{publication.venue}</p>
              {publication.details ? (
                <p className="text-xs leading-relaxed text-[#8fa6c9]">{publication.details}</p>
              ) : null}
            </div>

            <div className="space-y-3 rounded-xl border border-[#1e3a63] bg-[#071226] p-5">
              <div className="flex items-center justify-between gap-4">
                <p className="text-xs font-medium text-[#d7e2f2]">Reference citation</p>
                <button
                  type="button"
                  onClick={handleCopyCitation}
                  className="inline-flex items-center gap-1.5 text-xs text-[#b7c6de] transition-colors hover:text-[#e2b13c] cursor-pointer"
                >
                  {copiedCitation ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#e2b13c]" aria-hidden="true" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      Copy citation
                    </>
                  )}
                </button>
              </div>
              <p className="font-mono text-xs leading-relaxed text-[#cad6e8]">
                {publication.citation}
              </p>
            </div>

            {publication.doiUrl ? (
              <div className="pt-1">
                <a
                  href={publication.doiUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-10 items-center gap-1.5 rounded-md bg-[#e2b13c] px-4 py-2 text-xs font-semibold text-[#071226] transition-colors hover:bg-[#f0c454]"
                >
                  Open DOI / Publisher link
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            ) : null}

            {nextPublication ? (
              <div className="mt-8 border-t border-[#1e3a63] pt-6">
                <p className="text-xs text-[#8fa6c9]">Next entry</p>
                <button
                  type="button"
                  onClick={() => onSelectPublication(nextPublication)}
                  className="group mt-2 flex w-full items-center justify-between gap-4 text-left cursor-pointer"
                >
                  <span className="font-display text-base font-semibold text-[#f3f6fb] transition-colors group-hover:text-[#e2b13c]">
                    {nextPublication.title}
                  </span>
                  <ArrowRight
                    className="h-4 w-4 shrink-0 text-[#b7c6de] transition-transform group-hover:translate-x-0.5 group-hover:text-[#e2b13c]"
                    aria-hidden="true"
                  />
                </button>
              </div>
            ) : null}
          </div>
        </article>
      </div>
    </div>
  );
}
