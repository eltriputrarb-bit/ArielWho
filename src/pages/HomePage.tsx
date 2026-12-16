import { HarmonicLatticeCanvas } from '../components/HarmonicLatticeCanvas';
import type { PageId } from '../types';

interface HomePageProps {
  onNavigate: (page: PageId) => void;
}

export function HomePage({ onNavigate }: HomePageProps) {
  return (
    <main id="top" className="flex-1 animate-surface-enter">
      {/* Hero Section */}
      <section className="page-section">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg lg:gap-gutter-xl xl:gap-12 items-center">
          <div className="lg:col-span-6 flex flex-col gap-gutter-lg items-start">
            <div className="status-pill">
              <span className="dot-accent" aria-hidden="true" />
              <span className="font-label text-[10px] sm:text-label-md text-light-on-surface-variant dark:text-showcase-muted uppercase tracking-wider">
                ARCHIVE &amp; who
              </span>
            </div>

            <h1 className="hero-title">🥀</h1>

            <p className="body-copy">
              Who Pelajar yang sedang mendalami teknologi
            </p>

            <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-gutter-sm sm:gap-gutter-md pt-gutter-sm w-full sm:w-auto">
              <button
                type="button"
                onClick={() => onNavigate('gallery')}
                className="btn-primary"
              >
                Explore Gallery
              </button>

              <button
                type="button"
                onClick={() => onNavigate('profile')}
                className="btn-secondary"
              >
                Open Profile
              </button>
            </div>
          </div>

          <div className="lg:col-span-6">
            <article className="showcase-card">
              <header className="flex items-center justify-between gap-gutter-md border-b border-light-outline pb-gutter-md">
                <div className="flex items-center gap-gutter-sm">
                  <span className="dot-accent" aria-hidden="true" />
                  <span className="font-label text-[10px] sm:text-label-md text-on-showcase uppercase tracking-wider">
                    who // EXHIBITION 04
                  </span>
                </div>
                <span className="font-label text-[10px] sm:text-label-sm text-showcase-muted uppercase tabular-nums">
                  60 FPS · REALTIME
                </span>
              </header>

              <div className="relative rounded bg-light-on-background overflow-hidden border border-light-outline">
                <HarmonicLatticeCanvas />
                <div className="absolute bottom-gutter-md left-gutter-md right-gutter-md flex items-center justify-between pointer-events-none">
                  <span className="font-label text-[10px] sm:text-label-sm text-on-showcase uppercase">
                    RESONANCE STUDY · NO. 12
                  </span>
                  <span className="font-label text-[10px] sm:text-label-sm text-accent uppercase tabular-nums">
                    ACTIVE
                  </span>
                </div>
              </div>

              <footer className="flex items-center justify-between gap-gutter-md">
                <div>
                  <h2 className="font-title text-sm sm:text-title-md text-on-showcase">
                    Harmonic Lattice
                  </h2>
                  <p className="font-body text-xs sm:text-body-sm text-showcase-muted">
                    Featured in Gallery · Updated 2h ago
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onNavigate('gallery')}
                  aria-label="Inspect featured exhibition"
                  className="inline-flex items-center justify-center w-10 h-10 rounded border border-light-outline bg-showcase text-on-showcase transition-colors duration-state-change ease-state-change hover:border-accent"
                >
                  <span className="material-symbols-outlined text-title-md">
                    arrow_outward
                  </span>
                </button>
              </footer>
            </article>
          </div>
        </div>
      </section>

      {/* Profile Highlight Section */}
      <section className="page-band">
        <div className="container-wrap">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
            <div className="lg:col-span-7 flex flex-col gap-gutter-md">
              <span className="eyebrow">PROFILE</span>
              <h2 className="section-title">
                Your Creative Identity, Clearly Indexed.
              </h2>
              <p className="body-copy">
                Organize published works, technical specifications, and
                collaborator credits in one structured profile built for rapid
                inspection.
              </p>
            </div>
            <div className="lg:col-span-5">
              <a
                href="/profile"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('profile');
                }}
                className="profile-card"
              >
                <header className="flex items-center justify-between gap-gutter-md">
                  <div className="flex items-center gap-gutter-md">
                    <img
                      src="/images/029cdb5fe4e63.jpg"
                      alt="WHO logo"
                      className="w-12 h-12 rounded-full object-cover border border-light-outline-variant dark:border-zinc-700 shrink-0"
                    />
                    <div>
                      <h3 className="font-title text-sm sm:text-title-md text-light-on-surface dark:text-on-showcase">
                        WHO
                      </h3>
                      <p className="font-label text-[10px] sm:text-label-sm text-light-outline dark:text-showcase-muted uppercase">
                        @WHO · INDONESIA
                      </p>
                    </div>
                  </div>
                  <span className="material-symbols-outlined text-light-primary dark:text-accent">
                    arrow_forward
                  </span>
                </header>
                <p className="font-body text-xs sm:text-body-sm text-light-on-surface-variant dark:text-showcase-muted text-balance">
                  Pelajar yang sedang mendalami teknologi, desain, dan
                  fotografi—mencatat proses belajar serta berbagai karya selama
                  masa sekolah
                </p>
              </a>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
