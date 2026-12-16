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
    <header className="site-header">
      <div className="site-header-inner">
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('home');
          }}
          className="brand-link"
        >
          <span className="brand-text">WHO</span>
          <span className="dot-primary" aria-hidden="true" />
        </a>

        <div className="nav-group">
          <nav aria-label="Primary" className="nav-links">
            <a
              href="#gallery"
              aria-current={activePage === 'gallery' ? 'page' : undefined}
              onClick={(e) => {
                e.preventDefault();
                onNavigate('gallery');
              }}
              className={activePage === 'gallery' ? 'nav-link-active' : 'nav-link'}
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
              className={activePage === 'profile' ? 'nav-link-active' : 'nav-link'}
            >
              PROFILE
            </a>
          </nav>

          <button
            type="button"
            role="switch"
            aria-checked={isDark}
            aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            onClick={onToggleTheme}
            className="theme-btn"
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
