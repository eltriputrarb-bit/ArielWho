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
        <span className="footer-copy">WHO © 2026</span>
        <div className="flex items-center gap-gutter-lg">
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
        </div>
      </div>
    </footer>
  );
}
