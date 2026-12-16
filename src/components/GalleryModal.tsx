import { useEffect } from 'react';
import { createPortal } from 'react-dom';
import type { GalleryItem } from '../types';
import { VideoPlayer } from './VideoPlayer';

interface GalleryModalProps {
  item: GalleryItem | null;
  onClose: () => void;
  onPrev?: () => void;
  onNext?: () => void;
  hasPrev?: boolean;
  hasNext?: boolean;
}

export function GalleryModal({
  item,
  onClose,
  onPrev,
  onNext,
  hasPrev = false,
  hasNext = false,
}: GalleryModalProps) {
  useEffect(() => {
    if (!item) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft' && hasPrev && onPrev) onPrev();
      if (e.key === 'ArrowRight' && hasNext && onNext) onNext();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [item, onClose, onPrev, onNext, hasPrev, hasNext]);

  if (!item) return null;

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/85 backdrop-blur-sm p-3 sm:p-gutter-lg"
      onClick={onClose}
    >
      <div
        className="w-full max-w-4xl max-h-[90dvh] flex flex-col rounded bg-showcase text-on-showcase border border-zinc-700 overflow-hidden shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <header className="flex items-center justify-between gap-2 px-4 sm:px-gutter-lg py-3 sm:py-gutter-md border-b border-zinc-800 shrink-0">
          <div className="flex items-center gap-2 min-w-0">
            <span
              className="w-2 h-2 rounded-full bg-accent inline-block shrink-0"
              aria-hidden="true"
            />
            <span className="font-label text-[10px] sm:text-label-md text-accent uppercase tracking-wider">
              {item.tag}
            </span>
            <span className="font-label text-[10px] sm:text-label-sm text-showcase-muted tabular-nums truncate">
              · {item.date}
            </span>
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            {(hasPrev || hasNext) && (
              <>
                <button
                  type="button"
                  onClick={onPrev}
                  disabled={!hasPrev}
                  aria-label="Previous item"
                  className="inline-flex items-center justify-center w-8 h-8 sm:w-9 sm:h-9 rounded border border-zinc-700 bg-showcase text-on-showcase hover:border-accent disabled:opacity-35 disabled:pointer-events-none transition-colors duration-state-change ease-state-change"
                >
                  <span className="material-symbols-outlined text-[18px] sm:text-title-md">
                    chevron_left
                  </span>
                </button>
                <button
                  type="button"
                  onClick={onNext}
                  disabled={!hasNext}
                  aria-label="Next item"
                  className="inline-flex items-center justify-center w-8 h-8 sm:w-9 sm:h-9 rounded border border-zinc-700 bg-showcase text-on-showcase hover:border-accent disabled:opacity-35 disabled:pointer-events-none transition-colors duration-state-change ease-state-change"
                >
                  <span className="material-symbols-outlined text-[18px] sm:text-title-md">
                    chevron_right
                  </span>
                </button>
              </>
            )}

            <button
              type="button"
              onClick={onClose}
              aria-label="Close lightbox"
              className="inline-flex items-center justify-center w-8 h-8 sm:w-9 sm:h-9 rounded border border-zinc-700 bg-showcase text-on-showcase hover:border-accent transition-colors duration-state-change ease-state-change"
            >
              <span className="material-symbols-outlined text-[18px] sm:text-title-md">
                close
              </span>
            </button>
          </div>
        </header>

        <div className="overflow-y-auto flex-1">
          {item.image && (
            <div
              className="bg-black border-b border-zinc-800 flex items-center justify-center media-protect"
              onContextMenu={(e) => e.preventDefault()}
            >
              <img
                src={item.image}
                alt={item.imageAlt ?? item.title}
                draggable={false}
                className="w-full max-h-[55dvh] sm:max-h-[64vh] object-contain block mx-auto"
              />
            </div>
          )}

          {item.video && (
            <div className="bg-black border-b border-zinc-800">
              <VideoPlayer
                src={item.video}
                autoPlay
                className="w-full max-h-[55dvh] sm:max-h-[64vh] object-contain block mx-auto"
              />
            </div>
          )}

          <div className="p-4 sm:p-gutter-lg flex flex-col gap-1.5 sm:gap-gutter-sm">
            <h2
              id="modal-title"
              className="font-headline text-base sm:text-headline-md text-on-showcase"
            >
              {item.title}
            </h2>
            <p className="font-body text-xs sm:text-body-md text-showcase-muted">
              {item.description}
            </p>
            <div className="pt-3 mt-1 border-t border-zinc-800 flex flex-wrap items-center justify-between gap-2">
              <span className="font-label text-[10px] sm:text-label-sm text-showcase-muted uppercase">
                {item.source ?? `ARCHIVE // ${item.id.toUpperCase()}`}
              </span>
              <span className="font-label text-[10px] sm:text-label-sm text-on-showcase uppercase tabular-nums">
                {item.specs ?? item.author}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
}
