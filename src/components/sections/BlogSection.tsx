import React, { useState, useEffect, useMemo, useCallback } from 'react';
import { createPortal } from 'react-dom';
import { BLOG_CATEGORIES, BLOG_POSTS, BlogPostItem } from '../../data/blogData';
import { CANDIDATE_INFO } from '../../data/portfolioData';
import { LinkedinIcon } from '../common/SocialIcons';
import {
  ArrowUpRight,
  Calendar,
  ChevronLeft,
  ChevronRight,
  Clock,
  ExternalLink,
  Images,
  Sparkles,
  X,
} from 'lucide-react';

export const BlogSection: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [activePost, setActivePost] = useState<BlogPostItem | null>(null);
  const [activeImageIndex, setActiveImageIndex] = useState<number>(0);

  const filteredPosts = useMemo(() => {
    if (selectedCategory === 'All') return BLOG_POSTS;
    return BLOG_POSTS.filter((post) => post.category === selectedCategory);
  }, [selectedCategory]);

  const openPost = useCallback((post: BlogPostItem) => {
    setActivePost(post);
    setActiveImageIndex(0);
  }, []);

  const closePost = useCallback(() => {
    setActivePost(null);
    setActiveImageIndex(0);
  }, []);

  const showPrevImage = useCallback(() => {
    if (!activePost || activePost.images.length <= 1) return;
    setActiveImageIndex((prev) =>
      prev > 0 ? prev - 1 : activePost.images.length - 1
    );
  }, [activePost]);

  const showNextImage = useCallback(() => {
    if (!activePost || activePost.images.length <= 1) return;
    setActiveImageIndex((prev) =>
      prev < activePost.images.length - 1 ? prev + 1 : 0
    );
  }, [activePost]);

  useEffect(() => {
    if (!activePost) return;

    const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth;
    const originalBodyOverflow = document.body.style.overflow;
    const originalHtmlOverflow = document.documentElement.style.overflow;
    const originalPaddingRight = document.body.style.paddingRight;

    document.documentElement.style.overflow = 'hidden';
    document.body.style.overflow = 'hidden';
    if (scrollbarWidth > 0) {
      document.body.style.paddingRight = `${scrollbarWidth}px`;
    }

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        closePost();
      } else if (e.key === 'ArrowLeft') {
        showPrevImage();
      } else if (e.key === 'ArrowRight') {
        showNextImage();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.documentElement.style.overflow = originalHtmlOverflow;
      document.body.style.overflow = originalBodyOverflow;
      document.body.style.paddingRight = originalPaddingRight;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [activePost, closePost, showPrevImage, showNextImage]);

  const activeImage = activePost?.images[activeImageIndex];

  return (
    <section
      id="blog-dispatches"
      aria-label="Blog and LinkedIn Dispatches"
      className="relative w-full pt-14 sm:pt-18 pb-12 sm:pb-16 text-foreground overflow-hidden"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 md:px-12 overflow-x-clip">
        {/* Section Header */}
        <div className="border-b dark:border-white/10 border-black/10 pb-6 mb-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <div className="flex items-center gap-2.5 font-mono text-xs uppercase tracking-[0.25em] text-gold mb-2">
                <span className="font-semibold">11</span>
                <span className="dark:text-cream/40 text-neutral-400">/</span>
                <span className="dark:text-cream/70 text-neutral-600">
                  Blog &amp; LinkedIn Dispatches
                </span>
              </div>
              <h2 className="font-forum text-3xl sm:text-4xl lg:text-5xl dark:text-white text-neutral-900 tracking-tight leading-tight">
                Journal, Milestones &amp; LinkedIn Posts
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <a
                href={CANDIDATE_INFO.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 rounded-full border dark:border-gold/60 border-[#997300] dark:bg-gold/15 bg-[#997300] dark:text-gold text-white px-4 py-2 font-mono text-xs font-semibold tracking-wide transition-all duration-300 dark:hover:bg-gold/25 hover:bg-[#806000] shadow-sm"
              >
                <LinkedinIcon className="h-3.5 w-3.5" />
                <span>Follow on LinkedIn</span>
                <ExternalLink className="h-3 w-3" />
              </a>

              <div className="hidden sm:flex items-center gap-2 rounded-full border dark:border-white/10 border-black/10 dark:bg-white/[0.03] bg-white px-4 py-2 font-mono text-xs dark:text-cream/70 text-neutral-700 shadow-sm">
                <Sparkles className="h-3.5 w-3.5 text-gold" />
                <span>{BLOG_POSTS.length} Dispatches</span>
              </div>
            </div>
          </div>

          {/* Category Filters */}
          <div className="flex flex-wrap items-center gap-2 pt-6">
            {BLOG_CATEGORIES.map((category) => {
              const isSelected = selectedCategory === category;
              const count =
                category === 'All'
                  ? BLOG_POSTS.length
                  : BLOG_POSTS.filter((p) => p.category === category).length;

              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-mono transition-all duration-200 focus:outline-none ${
                    isSelected
                      ? 'border border-gold/60 bg-gold/15 text-gold font-semibold shadow-sm ring-1 ring-gold/40'
                      : 'border dark:border-white/10 border-black/10 dark:bg-white/[0.03] bg-white dark:text-cream/65 text-neutral-700 hover:text-black dark:hover:text-white'
                  }`}
                >
                  {isSelected && (
                    <span className="h-1.5 w-1.5 rounded-full bg-gold shadow-[0_0_6px_#d4af37]" />
                  )}
                  <span>{category}</span>
                  <span className="text-[10px] opacity-60">({count})</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* 3-Column Editorial Card Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredPosts.map((post) => {
            const cover = post.images[0];
            return (
              <article
                key={post.id}
                className="group flex flex-col overflow-hidden rounded-3xl border dark:border-white/10 border-black/10 dark:bg-[#111111] bg-white shadow-sm dark:shadow-[0_12px_32px_rgba(0,0,0,0.45)] transition-all duration-300 hover:border-gold/50 dark:hover:border-gold/50 hover:-translate-y-1"
              >
                {/* Cover Photo */}
                <button
                  type="button"
                  onClick={() => openPost(post)}
                  className="relative aspect-[16/10] w-full overflow-hidden dark:bg-[#0c0c0c] bg-neutral-100 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-gold/60"
                  aria-label={`Open full post: ${post.title}`}
                >
                  <img
                    src={cover.src}
                    alt={cover.alt}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/65 via-black/10 to-transparent" />

                  <div className="absolute top-3.5 left-3.5 flex flex-wrap items-center gap-2">
                    <span className="rounded-full border border-gold/50 bg-black/75 px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-gold backdrop-blur-md">
                      {post.category}
                    </span>
                    {post.featured && (
                      <span className="rounded-full border border-white/25 bg-black/70 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-white backdrop-blur-md">
                        Featured
                      </span>
                    )}
                  </div>

                  {post.images.length > 1 && (
                    <div className="absolute top-3.5 right-3.5 inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-black/75 px-2.5 py-1 font-mono text-[10px] text-white backdrop-blur-md">
                      <Images className="h-3 w-3 text-gold" />
                      <span>{post.images.length} Photos</span>
                    </div>
                  )}
                </button>

                {/* Card Body */}
                <div className="flex flex-1 flex-col p-5 sm:p-6">
                  {/* Meta Row */}
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 font-mono text-[11px] dark:text-cream/55 text-neutral-500 mb-3">
                    <span className="inline-flex items-center gap-1.5 text-[#0a66c2] dark:text-[#38bdf8] font-medium">
                      <LinkedinIcon className="h-3 w-3" />
                      <span>{post.postType}</span>
                    </span>
                    <span className="dark:text-white/20 text-black/20">•</span>
                    <span className="inline-flex items-center gap-1">
                      <Calendar className="h-3 w-3" />
                      <span>{post.date}</span>
                    </span>
                    <span className="dark:text-white/20 text-black/20">•</span>
                    <span className="inline-flex items-center gap-1">
                      <Clock className="h-3 w-3" />
                      <span>{post.readTime}</span>
                    </span>
                  </div>

                  <h3 className="font-forum text-xl dark:text-white text-neutral-900 leading-snug group-hover:text-gold transition-colors">
                    {post.title}
                  </h3>

                  {post.authorNote && (
                    <p className="mt-1.5 font-mono text-[11px] dark:text-cream/50 text-neutral-500">
                      {post.authorNote}
                    </p>
                  )}

                  <p className="mt-3 font-sans text-sm leading-relaxed dark:text-cream/75 text-neutral-600 font-light line-clamp-3">
                    {post.excerpt}
                  </p>

                  {/* Tags */}
                  <div className="mt-5 mb-6 flex flex-wrap gap-1.5">
                    {post.tags.slice(0, 4).map((tag) => (
                      <span
                        key={tag}
                        className="rounded-lg border dark:border-white/10 border-black/10 dark:bg-white/[0.03] bg-neutral-50 px-2.5 py-1 font-mono text-[10px] dark:text-cream/75 text-neutral-700"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>

                  {/* Card Actions */}
                  <div className="mt-auto pt-5 flex items-center justify-between gap-3 border-t dark:border-white/10 border-black/10">
                    <button
                      type="button"
                      onClick={() => openPost(post)}
                      className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-gold hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-gold/60 rounded"
                    >
                      <span>Read Full Post</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </button>

                    <a
                      href={post.linkedinUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full border dark:border-white/15 border-black/15 dark:bg-white/[0.04] bg-neutral-50 px-3 py-1.5 font-mono text-[11px] dark:text-cream/80 text-neutral-700 transition-colors hover:border-[#0a66c2] hover:text-[#0a66c2] dark:hover:border-[#38bdf8] dark:hover:text-[#38bdf8]"
                    >
                      <LinkedinIcon className="h-3 w-3" />
                      <span>View on LinkedIn</span>
                      <ExternalLink className="h-2.5 w-2.5" />
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Full Post Reader & Multi-Photo Gallery Modal */}
      {typeof document !== 'undefined' &&
        activePost &&
        activeImage &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="blog-modal-title"
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 md:p-8"
          >
            <div
              onClick={closePost}
              aria-hidden="true"
              className="fixed inset-0 bg-black/75 dark:bg-black/85 backdrop-blur-xl transition-opacity animate-in fade-in duration-200"
            />

            <div className="relative z-10 w-full max-w-4xl max-h-[88vh] overflow-y-auto overscroll-contain rounded-3xl border dark:border-white/15 border-black/15 dark:bg-[#0f0f0f] bg-white p-6 sm:p-8 dark:text-cream text-neutral-900 shadow-2xl animate-in zoom-in-95 duration-200">
            {/* Modal Header */}
            <div className="flex items-start justify-between gap-4 border-b dark:border-white/10 border-black/10 pb-5 mb-6">
              <div className="space-y-2">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-full border border-gold/40 bg-gold/10 px-3 py-1 font-mono text-[11px] font-semibold text-gold">
                    {activePost.category}
                  </span>
                  <span className="rounded-full border dark:border-white/15 border-black/10 dark:bg-white/5 bg-neutral-100 px-3 py-1 font-mono text-[11px] dark:text-cream/70 text-neutral-700">
                    {activePost.postType}
                  </span>
                  <span className="rounded-full border dark:border-white/10 border-black/10 dark:bg-white/[0.03] bg-neutral-100 px-3 py-1 font-mono text-[11px] dark:text-cream/55 text-neutral-500">
                    {activePost.date}
                  </span>
                </div>

                <h3
                  id="blog-modal-title"
                  className="font-forum text-2xl sm:text-3xl dark:text-white text-neutral-900 leading-tight"
                >
                  {activePost.title}
                </h3>

                {activePost.authorNote && (
                  <p className="font-mono text-xs dark:text-cream/55 text-neutral-500">
                    {activePost.authorNote}
                  </p>
                )}
              </div>

              <button
                type="button"
                onClick={closePost}
                aria-label="Close blog post modal"
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border dark:border-white/15 border-black/15 dark:bg-white/5 bg-black/5 dark:text-cream text-neutral-800 transition-all dark:hover:bg-white/15 hover:bg-black/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-gold/60"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Image Gallery Stage */}
            <div className="mb-6 space-y-3">
              <div className="relative flex w-full items-center justify-center overflow-hidden rounded-2xl border dark:border-white/10 border-black/10 dark:bg-[#141414] bg-neutral-100 p-3 min-h-[240px]">
                <img
                  src={activeImage.src}
                  alt={activeImage.alt}
                  className="max-h-[48vh] w-auto max-w-full rounded-lg object-contain shadow-md"
                />

                {activePost.images.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={showPrevImage}
                      aria-label="Previous photo"
                      className="absolute left-3 top-1/2 -translate-y-1/2 flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-black/75 text-white backdrop-blur-md transition-colors hover:border-gold hover:text-gold"
                    >
                      <ChevronLeft className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={showNextImage}
                      aria-label="Next photo"
                      className="absolute right-3 top-1/2 -translate-y-1/2 flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-black/75 text-white backdrop-blur-md transition-colors hover:border-gold hover:text-gold"
                    >
                      <ChevronRight className="h-4 w-4" />
                    </button>
                    <div className="absolute bottom-3 right-3 rounded-full border border-white/20 bg-black/75 px-3 py-1 font-mono text-[11px] text-white backdrop-blur-md">
                      {activeImageIndex + 1} / {activePost.images.length}
                    </div>
                  </>
                )}
              </div>

              {activeImage.caption && (
                <p className="font-mono text-xs dark:text-cream/60 text-neutral-600 text-center">
                  {activeImage.caption}
                </p>
              )}

              {activePost.images.length > 1 && (
                <div className="flex items-center gap-2 overflow-x-auto pb-1 pt-1">
                  {activePost.images.map((img, idx) => (
                    <button
                      key={img.src}
                      type="button"
                      onClick={() => setActiveImageIndex(idx)}
                      aria-label={`View photo ${idx + 1}`}
                      className={`relative h-14 w-20 shrink-0 overflow-hidden rounded-lg border transition-all focus:outline-none ${
                        idx === activeImageIndex
                          ? 'border-gold ring-2 ring-gold/40 opacity-100'
                          : 'dark:border-white/10 border-black/10 opacity-60 hover:opacity-100'
                      }`}
                    >
                      <img
                        src={img.src}
                        alt={img.alt}
                        loading="lazy"
                        className="h-full w-full object-cover"
                      />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Full Verbatim Caption */}
            <div className="space-y-4">
              <h4 className="font-mono text-xs uppercase tracking-[0.2em] dark:text-cream/50 text-neutral-500">
                LinkedIn Dispatch
              </h4>
              <div className="space-y-3 font-sans text-sm sm:text-base leading-relaxed dark:text-cream/85 text-neutral-700 font-light whitespace-pre-line">
                {activePost.caption.split('\n\n').map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>
            </div>

            {/* All Tags */}
            <div className="mt-6 flex flex-wrap gap-2">
              {activePost.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-lg border dark:border-white/10 border-black/10 dark:bg-white/[0.03] bg-neutral-50 px-3 py-1 font-mono text-xs dark:text-cream/80 text-neutral-800"
                >
                  #{tag}
                </span>
              ))}
            </div>

            {/* Modal Footer */}
            <div className="mt-8 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 border-t dark:border-white/10 border-black/10 pt-5">
              <a
                href={activePost.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 rounded-full border dark:border-gold/60 border-[#997300] dark:bg-gold/15 bg-[#997300] dark:text-gold text-white px-5 py-2.5 font-mono text-xs font-semibold tracking-wide transition-all duration-300 dark:hover:bg-gold/25 hover:bg-[#806000] shadow-sm"
              >
                <LinkedinIcon className="h-4 w-4" />
                <span>View Original Post on LinkedIn</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>

              <button
                type="button"
                onClick={closePost}
                className="rounded-full border dark:border-white/15 border-black/15 px-6 py-2.5 font-mono text-xs dark:text-cream/70 text-neutral-700 hover:text-black dark:hover:text-white transition-colors"
              >
                Close
              </button>
            </div>
          </div>
        </div>,
          document.body
        )}
    </section>
  );
};

export default BlogSection;
