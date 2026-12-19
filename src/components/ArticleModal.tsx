import { useEffect, useState } from 'react';
import { ArrowRight, Check, Copy, X } from 'lucide-react';
import type { BlogPost } from '../types/portfolio';

interface ArticleModalProps {
  post: BlogPost;
  nextPost: BlogPost | null;
  onClose: () => void;
  onSelectPost: (post: BlogPost) => void;
}

export function ArticleModal({ post, nextPost, onClose, onSelectPost }: ArticleModalProps) {
  const [copiedBlockIndex, setCopiedBlockIndex] = useState<number | null>(null);
  const [copiedLink, setCopiedLink] = useState(false);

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

  const handleCopyCode = async (code: string, index: number) => {
    try {
      await navigator.clipboard.writeText(code);
      setCopiedBlockIndex(index);
      window.setTimeout(() => setCopiedBlockIndex(null), 1800);
    } catch {
      setCopiedBlockIndex(null);
    }
  };

  const handleCopyLink = async () => {
    const url = `${window.location.origin}${window.location.pathname}#writing-${post.slug}`;
    try {
      await navigator.clipboard.writeText(url);
      setCopiedLink(true);
      window.setTimeout(() => setCopiedLink(false), 1800);
    } catch {
      setCopiedLink(false);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="article-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#050505]/85 p-4 backdrop-blur-sm md:p-8"
      onClick={onClose}
    >
      <div
        className="animate-modal-enter relative flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl border border-[#232329] bg-[#111114]"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-4 border-b border-[#232329] px-6 py-4">
          <div className="flex items-center gap-2 text-xs text-[#8e8e9a] tabular-nums">
            <span>{post.category}</span>
            <span aria-hidden="true">·</span>
            <time dateTime={post.isoDate}>{post.date}</time>
            <span aria-hidden="true">·</span>
            <span>{post.readTime}</span>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleCopyLink}
              className="inline-flex h-9 items-center gap-1.5 rounded-md border border-[#232329] px-3 text-xs font-medium text-[#a8a8b3] transition-colors hover:border-[#32323b] hover:text-[#f4f4f5] cursor-pointer"
            >
              {copiedLink ? (
                <>
                  <Check className="h-3.5 w-3.5 text-[#e5a93b]" aria-hidden="true" />
                  Copied
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                  Copy link
                </>
              )}
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close article"
              className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-md border border-[#232329] text-[#a8a8b3] transition-colors hover:border-[#32323b] hover:text-[#f4f4f5] cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        <article className="overflow-y-auto px-6 py-8 md:px-12 md:py-12">
          <div className="mx-auto max-w-[65ch] space-y-6">
            <header className="space-y-4 border-b border-[#232329] pb-8">
              <h2
                id="article-modal-title"
                className="font-serif text-3xl font-medium leading-[1.18] tracking-[-0.02em] text-[#f4f4f5] md:text-[40px]"
              >
                {post.title}
              </h2>
              <p className="text-base leading-relaxed text-[#a8a8b3]">
                {post.excerpt}
              </p>
            </header>

            <div className="space-y-6 pt-2">
              {post.blocks.map((block, index) => {
                if (block.type === 'heading') {
                  return (
                    <h3
                      key={`${post.id}-${index}`}
                      className="font-display pt-4 text-xl font-semibold tracking-tight text-[#f4f4f5]"
                    >
                      {block.content}
                    </h3>
                  );
                }

                if (block.type === 'quote') {
                  return (
                    <blockquote
                      key={`${post.id}-${index}`}
                      className="rounded-xl border border-[#232329] bg-[#0e0e11] px-6 py-5 font-serif text-lg leading-relaxed text-[#f4f4f5]"
                    >
                      “{block.content}”
                    </blockquote>
                  );
                }

                if (block.type === 'code') {
                  const isCopied = copiedBlockIndex === index;
                  return (
                    <div
                      key={`${post.id}-${index}`}
                      className="overflow-hidden rounded-xl border border-[#232329] bg-[#09090b]"
                    >
                      <div className="flex items-center justify-between border-b border-[#232329] px-4 py-2">
                        <span className="font-mono text-xs text-[#8e8e9a]">
                          {block.language || 'code'}
                        </span>
                        <button
                          type="button"
                          onClick={() => handleCopyCode(block.content, index)}
                          className="inline-flex items-center gap-1.5 text-xs text-[#a8a8b3] transition-colors hover:text-[#f4f4f5] cursor-pointer"
                        >
                          {isCopied ? (
                            <>
                              <Check className="h-3.5 w-3.5 text-[#e5a93b]" aria-hidden="true" />
                              Copied
                            </>
                          ) : (
                            <>
                              <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                              Copy
                            </>
                          )}
                        </button>
                      </div>
                      <pre className="overflow-x-auto p-4 font-mono text-[13px] leading-relaxed text-[#d4d4d8]">
                        <code>{block.content}</code>
                      </pre>
                    </div>
                  );
                }

                if (block.type === 'list' && block.items) {
                  return (
                    <div key={`${post.id}-${index}`} className="space-y-3">
                      <p className="text-sm font-medium text-[#d4d4d8]">{block.content}</p>
                      <ul className="space-y-2.5">
                        {block.items.map((item) => (
                          <li
                            key={item}
                            className="flex gap-3 text-[15px] leading-[1.68] text-[#a8a8b3]"
                          >
                            <span
                              className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#e5a93b]"
                              aria-hidden="true"
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  );
                }

                return (
                  <p
                    key={`${post.id}-${index}`}
                    className="text-[15px] leading-[1.75] text-[#c4c4cc] md:text-base"
                  >
                    {block.content}
                  </p>
                );
              })}
            </div>

            {nextPost ? (
              <div className="mt-12 border-t border-[#232329] pt-8">
                <p className="text-xs text-[#8e8e9a]">Continue reading</p>
                <button
                  type="button"
                  onClick={() => onSelectPost(nextPost)}
                  className="group mt-2 flex w-full items-center justify-between gap-4 text-left cursor-pointer"
                >
                  <span className="font-display text-lg font-semibold text-[#f4f4f5] transition-colors group-hover:text-[#e5a93b]">
                    {nextPost.title}
                  </span>
                  <ArrowRight
                    className="h-4 w-4 shrink-0 text-[#a8a8b3] transition-transform group-hover:translate-x-0.5 group-hover:text-[#e5a93b]"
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
