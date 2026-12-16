import { useEffect } from 'react';
import type { GalleryItem } from '../types';
import { VideoPlayer } from './VideoPlayer';

interface GalleryModalProps {
  item: GalleryItem | null;
  onClose: () => void;
}

export function GalleryModal({ item, onClose }: GalleryModalProps) {
  useEffect(() => {
    if (!item) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [item, onClose]);

  if (!item) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-light-on-background/70 p-gutter-md animate-surface-enter"
      onClick={onClose}
    >
      <div
        className="w-full max-w-3xl rounded bg-showcase text-on-showcase border border-light-outline overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <header className="flex items-center justify-between gap-gutter-md px-gutter-lg py-gutter-md border-b border-light-outline">
          <div className="flex items-center gap-gutter-sm">
            <span className="w-2 h-2 rounded-full bg-accent inline-block" aria-hidden="true" />
            <span className="font-label text-label-md text-accent uppercase tracking-wider">
              {item.tag}
            </span>
            <span className="font-label text-label-sm text-showcase-muted tabular-nums">
              · {item.date}
            </span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close detail view"
            className="inline-flex items-center justify-center w-9 h-9 rounded border border-light-outline bg-showcase text-on-showcase hover:border-accent transition-colors duration-state-change ease-state-change"
          >
            <span className="material-symbols-outlined text-title-md">close</span>
          </button>
        </header>

        {item.image && (
          <div className="bg-light-on-background border-b border-light-outline">
            <img
              src={item.image}
              alt={item.imageAlt ?? item.title}
              className="w-full max-h-[60vh] object-contain block mx-auto"
            />
          </div>
        )}

        {item.video && (
          <div className="bg-light-on-background border-b border-light-outline">
            <VideoPlayer
              src={item.video}
              autoPlay
              className="w-full max-h-[60vh] object-contain block mx-auto"
            />
          </div>
        )}

        <div className="p-gutter-lg flex flex-col gap-gutter-sm">
          <h2 id="modal-title" className="font-headline text-headline-md text-on-showcase">
            {item.title}
          </h2>
          <p className="font-body text-body-md text-showcase-muted">{item.description}</p>
          <div className="pt-gutter-md mt-gutter-xs border-t border-light-outline flex flex-wrap items-center justify-between gap-gutter-sm">
            <span className="font-label text-label-sm text-showcase-muted uppercase">
              {item.source ?? `ARCHIVE // ${item.id.toUpperCase()}`}
            </span>
            <span className="font-label text-label-sm text-on-showcase uppercase tabular-nums">
              {item.specs ?? item.author}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
