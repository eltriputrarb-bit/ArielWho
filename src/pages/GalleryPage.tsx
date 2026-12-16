import { useState } from 'react';
import { GalleryModal } from '../components/GalleryModal';
import { VideoPlayer } from '../components/VideoPlayer';
import { FEATURED_PHOTO, GALLERY_ITEMS } from '../data/eltriData';
import type { GalleryCategory, GalleryItem } from '../types';

const FILTER_TABS: { id: GalleryCategory; label: string }[] = [
  { id: 'all', label: 'All (3)' },
  { id: 'photography', label: 'Photography' },
  { id: 'video', label: 'Video' },
];

export function GalleryPage() {
  const [filter, setFilter] = useState<GalleryCategory>('all');
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const showFeatured = filter === 'all' || filter === FEATURED_PHOTO.category;
  const visibleItems = GALLERY_ITEMS.filter(
    (item) => filter === 'all' || item.category === filter
  );
  const lightboxList: GalleryItem[] = [
    ...(showFeatured ? [FEATURED_PHOTO] : []),
    ...visibleItems,
  ];
  const selectedItem =
    selectedIndex !== null ? (lightboxList[selectedIndex] ?? null) : null;

  return (
    <main id="gallery-top" className="flex-1 animate-surface-enter">
      {/* Gallery Header & Filter Bar */}
      <section className="max-w-7xl mx-auto px-5 lg:px-12 pt-10 sm:pt-14 lg:pt-section pb-gutter-lg lg:pb-gutter-xl">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-gutter-lg border-b border-light-outline-variant dark:border-zinc-800 pb-gutter-xl">
          <div className="flex flex-col gap-gutter-sm">
            <div className="inline-flex items-center gap-gutter-sm">
              <span
                className="w-2 h-2 rounded-full bg-accent inline-block"
                aria-hidden="true"
              />
              <span className="font-label text-[10px] sm:text-label-md text-light-primary dark:text-accent uppercase tracking-wider">
                GALLERY // ARCHIVE 2026
              </span>
            </div>
            <h1 className="font-display text-2xl sm:text-display-lg-mobile lg:text-headline-lg text-light-on-surface dark:text-on-showcase text-balance">
              Exhibitions &amp; Field Captures
            </h1>
            <p className="font-body text-xs sm:text-body-md text-light-on-surface-variant dark:text-showcase-muted max-w-prose text-pretty">
              Curated street photography and spatial studies indexed by medium
              and date.
            </p>
          </div>

          {/* Category Filter Pills */}
          <div
            role="tablist"
            aria-label="Filter gallery works"
            className="flex flex-wrap items-center gap-gutter-sm"
          >
            {FILTER_TABS.map((tab) => {
              const active = filter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => {
                    setFilter(tab.id);
                    setSelectedIndex(null);
                  }}
                  className={
                    active
                      ? 'px-gutter-md py-gutter-xs rounded-full bg-light-primary text-light-on-primary font-label text-[10px] sm:text-label-md uppercase tracking-wider transition-colors duration-state-change ease-state-change'
                      : 'px-gutter-md py-gutter-xs rounded-full border border-light-outline-variant dark:border-zinc-700 bg-light-surface dark:bg-showcase text-light-on-surface-variant dark:text-showcase-muted font-label text-[10px] sm:text-label-md uppercase tracking-wider hover:border-light-primary dark:hover:border-accent transition-colors duration-state-change ease-state-change'
                  }
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Featured Submission (foto1.jpg) */}
      {showFeatured && (
        <section className="max-w-7xl mx-auto px-5 lg:px-12 pb-gutter-lg lg:pb-gutter-xl">
          <article className="rounded bg-showcase text-on-showcase border border-light-outline-variant dark:border-zinc-800 overflow-hidden grid grid-cols-1 lg:grid-cols-12">
            {/* Image Container */}
            <div
              className="lg:col-span-7 bg-light-on-background cursor-zoom-in relative group"
              onClick={() => setSelectedIndex(0)}
            >
              <img
                src={FEATURED_PHOTO.image}
                alt={FEATURED_PHOTO.imageAlt}
                className="w-full h-56 sm:h-80 lg:h-[420px] object-cover block transition-opacity duration-state-change group-hover:opacity-95"
              />
            </div>

            {/* Metadata & Editorial Panel */}
            <div className="lg:col-span-5 p-5 sm:p-gutter-lg lg:p-gutter-xl flex flex-col justify-between gap-gutter-lg">
              <div className="flex flex-col gap-gutter-md">
                <div className="flex items-center justify-between gap-gutter-sm border-b border-light-outline pb-gutter-md">
                  <span className="font-label text-[10px] sm:text-label-md text-accent uppercase tracking-wider">
                    {FEATURED_PHOTO.tag}
                  </span>
                  <span className="font-label text-[10px] sm:text-label-sm text-showcase-muted tabular-nums">
                    {FEATURED_PHOTO.date}
                  </span>
                </div>

                <h2 className="font-headline text-lg sm:text-headline-md text-on-showcase text-balance">
                  {FEATURED_PHOTO.title}
                </h2>

                <p className="font-body text-xs sm:text-body-md text-showcase-muted text-pretty">
                  {FEATURED_PHOTO.description}
                </p>
              </div>

              <div className="flex flex-col gap-gutter-md pt-gutter-md border-t border-light-outline">
                <div className="flex items-center justify-between">
                  <span className="font-label text-[10px] sm:text-label-sm text-showcase-muted uppercase">
                    {FEATURED_PHOTO.source}
                  </span>
                  <span className="font-label text-[10px] sm:text-label-sm text-on-showcase uppercase tabular-nums">
                    {FEATURED_PHOTO.specs}
                  </span>
                </div>

                <div className="flex items-center justify-between gap-gutter-md">
                  <span className="font-body text-xs sm:text-body-sm text-showcase-muted">
                    {FEATURED_PHOTO.author}
                  </span>
                  <button
                    type="button"
                    onClick={() => setSelectedIndex(0)}
                    aria-label="Inspect Kota Makassar details"
                    className="inline-flex items-center justify-center w-10 h-10 rounded border border-light-outline bg-showcase text-on-showcase transition-colors duration-state-change ease-state-change hover:border-accent"
                  >
                    <span className="material-symbols-outlined text-title-md">
                      arrow_outward
                    </span>
                  </button>
                </div>
              </div>
            </div>
          </article>
        </section>
      )}

      {/* Gallery Grid */}
      <section className="max-w-7xl mx-auto px-5 lg:px-12 pb-12 sm:pb-16 lg:pb-section">
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-gutter-lg items-stretch">
          {visibleItems.map((item, idx) => (
            <article
              key={`${item.id}-${idx}`}
              onClick={() => setSelectedIndex((showFeatured ? 1 : 0) + idx)}
              className="h-full rounded border border-light-outline-variant dark:border-zinc-800 bg-light-surface dark:bg-showcase p-3 sm:p-gutter-lg flex flex-col justify-between gap-2.5 sm:gap-gutter-md cursor-pointer transition-colors duration-state-change ease-state-change hover:border-light-primary dark:hover:border-accent"
            >
              <div className="flex flex-col gap-2.5 sm:gap-gutter-md">
                {item.visualType === 'photo' && item.image && (
                  <div className="rounded overflow-hidden border border-light-outline-variant dark:border-zinc-700 bg-light-surface-container dark:bg-light-on-background">
                    <img
                      src={item.image}
                      alt={item.imageAlt}
                      className={`w-full h-28 sm:h-44 object-cover ${item.imagePosition ?? ''} block`}
                    />
                  </div>
                )}

                {item.visualType === 'video' && item.video && (
                  <div className="rounded overflow-hidden border border-light-outline-variant dark:border-zinc-700 bg-light-on-background">
                    <VideoPlayer
                      src={item.video}
                      className="w-full h-28 sm:h-44 object-cover block"
                    />
                  </div>
                )}

                <header className="flex flex-col gap-1 sm:gap-gutter-xs">
                  <div className="flex items-center justify-between gap-1 sm:gap-gutter-sm">
                    <span className="font-label text-[9px] sm:text-label-sm text-light-primary dark:text-accent uppercase">
                      {item.tag}
                    </span>
                    <span className="font-label text-[9px] sm:text-label-sm text-light-outline dark:text-showcase-muted tabular-nums truncate">
                      {item.date}
                    </span>
                  </div>
                  <h3 className="font-title text-[13px] sm:text-title-md text-light-on-surface dark:text-on-showcase leading-snug">
                    {item.title}
                  </h3>
                  <p className="font-body text-[11px] sm:text-body-sm text-light-on-surface-variant dark:text-showcase-muted line-clamp-2 sm:line-clamp-none">
                    {item.description}
                  </p>
                </header>
              </div>

              <footer className="pt-2 sm:pt-gutter-sm border-t border-light-outline-variant dark:border-zinc-800 flex items-center justify-between">
                <span className="font-label text-[9px] sm:text-label-sm text-light-outline dark:text-showcase-muted uppercase">
                  {item.author}
                </span>
                <span className="material-symbols-outlined text-light-primary dark:text-accent text-base sm:text-title-md">
                  {item.icon}
                </span>
              </footer>
            </article>
          ))}
        </div>
      </section>

      <GalleryModal
        item={selectedItem}
        onClose={() => setSelectedIndex(null)}
        hasPrev={selectedIndex !== null && selectedIndex > 0}
        hasNext={
          selectedIndex !== null && selectedIndex < lightboxList.length - 1
        }
        onPrev={() => {
          setSelectedIndex((prev) =>
            prev !== null && prev > 0 ? prev - 1 : prev
          );
        }}
        onNext={() => {
          setSelectedIndex((prev) =>
            prev !== null && prev < lightboxList.length - 1 ? prev + 1 : prev
          );
        }}
      />
    </main>
  );
}
