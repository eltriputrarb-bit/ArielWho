import type { PageId } from '../types';

interface NavbarProps {
  activePage: PageId;
  onNavigate: (page: PageId) => void;
  isDark: boolean;
  onToggleTheme: () => void;
}

export function Navbar({
  activePage,
  onNavigate,
  isDark,
  onToggleTheme,
}: NavbarProps) {
  return (
    <header className="sticky top-0 z-30 border-b border-light-outline-variant dark:border-zinc-800 bg-light-surface dark:bg-light-on-background transition-colors duration-state-change ease-state-change">
      <div className="max-w-7xl mx-auto px-5 lg:px-12 h-16 sm:h-20 flex items-center justify-between gap-3 sm:gap-gutter-lg">
        {/* Brand */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('home');
          }}
          className="inline-flex items-center gap-gutter-xs focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-primary rounded-sm"
        >
          <span className="font-display text-sm sm:text-title-md text-light-on-surface dark:text-on-showcase tracking-tight font-semibold">
            ELTRI
          </span>
          <span
            className="w-2 h-2 rounded-full bg-light-primary inline-block"
            aria-hidden="true"
          />
        </a>

        {/* Primary Navigation + Theme Toggle */}
        <div className="flex items-center gap-3 sm:gap-gutter-lg lg:gap-gutter-xl">
          <nav aria-label="Primary" className="flex items-center gap-4 sm:gap-gutter-lg lg:gap-gutter-xl">
            <a
              href="#gallery"
              aria-current={activePage === 'gallery' ? 'page' : undefined}
              onClick={(e) => {
                e.preventDefault();
                onNavigate('gallery');
              }}
              className={`font-label text-[10px] sm:text-label-md uppercase tracking-wider py-gutter-xs transition-colors duration-state-change ease-state-change ${
                activePage === 'gallery'
                  ? 'text-light-on-surface dark:text-on-showcase border-b-2 border-light-primary'
                  : 'text-light-on-surface-variant dark:text-showcase-muted hover:text-light-primary dark:hover:text-on-showcase'
              }`}
            >
              GALLERY
            </a>
            <a
              href="#profile"
              aria-current={activePage === 'profile' ? 'page' : undefined}
              onClick={(e) => {
                e.preventDefault();
                onNavigate('profile');
              }}
              className={`font-label text-[10px] sm:text-label-md uppercase tracking-wider py-gutter-xs transition-colors duration-state-change ease-state-change ${
                activePage === 'profile'
                  ? 'text-light-on-surface dark:text-on-showcase border-b-2 border-light-primary'
                  : 'text-light-on-surface-variant dark:text-showcase-muted hover:text-light-primary dark:hover:text-on-showcase'
              }`}
            >
              PROFILE
            </a>
          </nav>

          {/* Light / Dark Mode Switch */}
          <button
            type="button"
            role="switch"
            aria-checked={isDark}
            aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            onClick={onToggleTheme}
            className="inline-flex items-center gap-gutter-xs px-gutter-sm py-gutter-xs rounded-full border border-light-outline-variant dark:border-zinc-700 bg-light-surface-container-low dark:bg-showcase text-light-on-surface dark:text-on-showcase font-label text-[10px] sm:text-label-sm uppercase tracking-wider hover:border-light-primary dark:hover:border-accent transition-colors duration-state-change ease-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-primary"
          >
            <span
              className={`material-symbols-outlined text-[16px] ${
                isDark ? 'text-accent' : 'text-light-primary'
              }`}
            >
              {isDark ? 'dark_mode' : 'light_mode'}
            </span>
            <span className="hidden sm:inline">
              {isDark ? 'DARK' : 'LIGHT'}
            </span>
          </button>
        </div>
      </div>
    </header>
  );
}
