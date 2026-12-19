import type { PageId } from '../types';

interface FooterProps {
  activePage: PageId;
  onNavigate: (page: PageId) => void;
}

export function Footer({ activePage, onNavigate }: FooterProps) {
  return (
    <footer className="site-footer">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: "url('/images/AY6E961MYhSY4vAuuo.jpg')" }}
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/60 to-black/45"
        aria-hidden="true"
      />
      <div className="site-footer-inner">
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('home');
          }}
          className="inline-flex items-center gap-2.5 group"
        >
          <img
            src="/favicon.jpg"
            alt="WHO logo"
            className="w-7 h-7 sm:w-8 sm:h-8 rounded-full object-cover border border-white/25 bg-white shrink-0"
          />
          <span className="footer-copy group-hover:text-white transition-colors">
            WHO © 2026
          </span>
        </a>

        <div className="flex items-center gap-3 sm:gap-gutter-lg shrink-0">
          <a
            href="/gallery"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('gallery');
            }}
            className={activePage === 'gallery' ? 'footer-link-active' : 'footer-link'}
          >
            GALLERY
          </a>
          <a
            href="/profile"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('profile');
            }}
            className={activePage === 'profile' ? 'footer-link-active' : 'footer-link'}
          >
            PROFILE
          </a>

          <a
            href="https://www.instagram.com/eltriputra?utm_source=qr&dmpr=cDE5ZXllNXB4dHNo"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram @eltriputra"
            className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-white/15 hover:bg-white/25 border border-white/20 text-white inline-flex items-center justify-center transition-colors duration-state-change ease-state-change shrink-0"
          >
            <svg
              viewBox="0 0 24 24"
              className="w-4 h-4 fill-current"
              aria-hidden="true"
            >
              <path d="M7.75 2h8.5A5.75 5.75 0 0 1 22 7.75v8.5A5.75 5.75 0 0 1 16.25 22h-8.5A5.75 5.75 0 0 1 2 16.25v-8.5A5.75 5.75 0 0 1 7.75 2Zm0 1.8A3.95 3.95 0 0 0 3.8 7.75v8.5a3.95 3.95 0 0 0 3.95 3.95h8.5a3.95 3.95 0 0 0 3.95-3.95v-8.5a3.95 3.95 0 0 0-3.95-3.95h-8.5Zm9.65 1.45a1.15 1.15 0 1 1 0 2.3 1.15 1.15 0 0 1 0-2.3ZM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10Zm0 1.8a3.2 3.2 0 1 0 0 6.4 3.2 3.2 0 0 0 0-6.4Z" />
            </svg>
          </a>
        </div>
      </div>
    </footer>
  );
}
