import type { PageId } from '../types';

interface FooterProps {
  activePage: PageId;
  onNavigate: (page: PageId) => void;
}

export function Footer({ activePage, onNavigate }: FooterProps) {
  return (
    <footer className="relative overflow-hidden border-t border-light-outline-variant dark:border-zinc-800 bg-showcase">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: "url('/images/footer-bg.jpg')" }}
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/60 to-black/45"
        aria-hidden="true"
      />
      <div className="relative z-10 max-w-7xl mx-auto px-5 lg:px-12 py-8 sm:py-12 flex flex-col sm:flex-row items-center justify-between gap-gutter-md">
        <span className="font-label text-[10px] sm:text-label-sm text-white/90 uppercase drop-shadow-sm">
          WHO © 2026
        </span>
        <div className="flex items-center gap-gutter-lg">
          <a
            href="#gallery"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('gallery');
            }}
            className={`font-label text-[10px] sm:text-label-sm uppercase transition-colors duration-state-change ease-state-change drop-shadow-sm ${
              activePage === 'gallery'
                ? 'text-accent'
                : 'text-white/80 hover:text-white'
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
            className={`font-label text-[10px] sm:text-label-sm uppercase transition-colors duration-state-change ease-state-change drop-shadow-sm ${
              activePage === 'profile'
                ? 'text-accent'
                : 'text-white/80 hover:text-white'
            }`}
          >
            PROFILE
          </a>
        </div>
      </div>
    </footer>
  );
}
