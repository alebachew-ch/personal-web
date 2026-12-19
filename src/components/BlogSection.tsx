import { useMemo, useState } from 'react';
import { ArrowUpRight, Search, X } from 'lucide-react';
import { POSTS } from '../data/posts';
import type { BlogPost, PostCategory } from '../types/portfolio';

const POST_CATEGORIES: PostCategory[] = ['All', 'Engineering', 'Design', 'Performance'];

interface BlogSectionProps {
  onSelectPost: (post: BlogPost) => void;
}

export function BlogSection({ onSelectPost }: BlogSectionProps) {
  const [activeCategory, setActiveCategory] = useState<PostCategory>('All');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredPosts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return POSTS.filter((post) => {
      const matchesCategory = activeCategory === 'All' || post.category === activeCategory;
      const matchesQuery =
        !query ||
        post.title.toLowerCase().includes(query) ||
        post.excerpt.toLowerCase().includes(query) ||
        post.category.toLowerCase().includes(query);
      return matchesCategory && matchesQuery;
    });
  }, [activeCategory, searchQuery]);

  return (
    <section
      id="writing"
      className="border-t border-[#232329] py-20 md:py-28"
    >
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="space-y-3">
            <h2 className="font-display text-3xl font-semibold tracking-tight text-[#f4f4f5] md:text-4xl">
              Writing
            </h2>
            <p className="max-w-xl text-sm leading-relaxed text-[#a8a8b3] md:text-base">
              Notes on interface craft, resilient web architecture, and keeping frontends fast.
            </p>
          </div>

          <div className="relative w-full md:w-72">
            <Search
              className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#8e8e9a]"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(event) => setSearchQuery(event.target.value)}
              placeholder="Search essays..."
              aria-label="Search essays"
              className="h-10 w-full rounded-md border border-[#232329] bg-[#111114] pl-9 pr-9 text-sm text-[#f4f4f5] placeholder:text-[#8e8e9a] transition-colors focus:border-[#e5a93b] focus:outline-none"
            />
            {searchQuery ? (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Clear search"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded p-1 text-[#8e8e9a] hover:text-[#f4f4f5] cursor-pointer"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            ) : null}
          </div>
        </div>

        {/* Filter bar */}
        <div
          role="tablist"
          aria-label="Filter essays by topic"
          className="mt-8 inline-flex w-fit max-w-full flex-wrap items-center gap-1 rounded-lg border border-[#232329] bg-[#111114] p-1"
        >
          {POST_CATEGORIES.map((category) => {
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

        {/* Hairline-divided editorial index */}
        <div className="mt-10 border-t border-[#232329]">
          {filteredPosts.length === 0 ? (
            <div className="py-16 text-center">
              <p className="text-sm text-[#a8a8b3]">No essays match your current filter.</p>
              <button
                type="button"
                onClick={() => {
                  setActiveCategory('All');
                  setSearchQuery('');
                }}
                className="mt-3 text-sm font-medium text-[#e5a93b] underline underline-offset-4 hover:text-[#f0b954] cursor-pointer"
              >
                Reset filters
              </button>
            </div>
          ) : (
            filteredPosts.map((post) => (
              <article
                key={post.id}
                className="border-b border-[#232329]"
              >
                <button
                  type="button"
                  onClick={() => onSelectPost(post)}
                  className="group grid w-full grid-cols-1 gap-3 py-7 text-left transition-colors duration-150 md:grid-cols-12 md:items-baseline md:gap-8 cursor-pointer"
                >
                  <time
                    dateTime={post.isoDate}
                    className="font-mono tabular-nums text-xs text-[#8e8e9a] md:col-span-2"
                  >
                    {post.date}
                  </time>

                  <div className="space-y-2 md:col-span-7">
                    <h3 className="font-display text-lg font-semibold tracking-tight text-[#f4f4f5] transition-colors group-hover:text-[#e5a93b] md:text-xl">
                      {post.title}
                    </h3>
                    <p className="max-w-[62ch] text-sm leading-relaxed text-[#a8a8b3]">
                      {post.excerpt}
                    </p>
                  </div>

                  <div className="flex items-center justify-between gap-4 text-xs text-[#8e8e9a] md:col-span-3 md:justify-end">
                    <span className="whitespace-nowrap">
                      {post.category}
                      <span className="mx-1.5" aria-hidden="true">
                        ·
                      </span>
                      {post.readTime}
                    </span>
                    <ArrowUpRight
                      className="h-4 w-4 shrink-0 text-[#8e8e9a] transition-all duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#e5a93b]"
                      aria-hidden="true"
                    />
                  </div>
                </button>
              </article>
            ))
          )}
        </div>
      </div>
    </section>
  );
}
