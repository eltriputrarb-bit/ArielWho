import type { PageId } from '../types';

interface FooterProps {
  activePage: PageId;
  onNavigate: (page: PageId) => void;
}

export function Footer({ activePage, onNavigate }: FooterProps) {
  return (
    <footer className="border-t border-light-outline-variant dark:border-zinc-800 bg-light-surface dark:bg-light-on-background transition-colors duration-state-change ease-state-change">
      <div className="max-w-7xl mx-auto px-5 lg:px-12 py-gutter-lg flex flex-col sm:flex-row items-center justify-between gap-gutter-md">
        <span className="font-label text-[10px] sm:text-label-sm text-light-outline dark:text-showcase-muted uppercase">
          ELTRI © 2026
        </span>
        <div className="flex items-center gap-gutter-lg">
          <a
            href="#gallery"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('gallery');
            }}
            className={`font-label text-[10px] sm:text-label-sm uppercase transition-colors duration-state-change ease-state-change ${
              activePage === 'gallery'
                ? 'text-light-primary dark:text-accent'
                : 'text-light-on-surface-variant dark:text-showcase-muted hover:text-light-primary dark:hover:text-on-showcase'
            }`}
          >
            GALLERY
          </a>
          <a
            href="#profile"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('profile');
            }}
            className={`font-label text-[10px] sm:text-label-sm uppercase transition-colors duration-state-change ease-state-change ${
              activePage === 'profile'
                ? 'text-light-primary dark:text-accent'
                : 'text-light-on-surface-variant dark:text-showcase-muted hover:text-light-primary dark:hover:text-on-showcase'
            }`}
          >
            PROFILE
          </a>
        </div>
      </div>
    </footer>
  );
}
