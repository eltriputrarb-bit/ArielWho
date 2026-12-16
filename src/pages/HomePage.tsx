import { HarmonicLatticeCanvas } from '../components/HarmonicLatticeCanvas';
import type { PageId } from '../types';

interface HomePageProps {
  onNavigate: (page: PageId) => void;
}

export function HomePage({ onNavigate }: HomePageProps) {
  return (
    <main id="top" className="flex-1 animate-surface-enter">
      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-5 lg:px-12 py-10 sm:py-14 lg:py-section">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg lg:gap-gutter-xl xl:gap-12 items-center">
          {/* Left Column: Editorial Headline & Actions */}
          <div className="lg:col-span-6 flex flex-col gap-gutter-lg items-start">
            <div className="inline-flex items-center gap-gutter-sm px-gutter-md py-gutter-xs rounded-full border border-light-outline-variant dark:border-zinc-700 bg-light-surface-container-low dark:bg-showcase">
              <span
                className="w-2 h-2 rounded-full bg-accent inline-block"
                aria-hidden="true"
              />
              <span className="font-label text-[10px] sm:text-label-md text-light-on-surface-variant dark:text-showcase-muted uppercase tracking-wider">
                ARCHIVE &amp; STUDIO EDITION
              </span>
            </div>

            <h1 className="font-display text-2xl sm:text-display-lg-mobile lg:text-display-lg text-light-on-surface dark:text-on-showcase text-balance">
              Curated Visuals. Living Profiles.
            </h1>

            <p className="font-body text-xs sm:text-body-md text-light-on-surface-variant dark:text-showcase-muted max-w-prose text-pretty">
              ELTRI brings high-contrast digital exhibitions, interactive spatial
              studies, and verified creator portfolios together in a calm,
              distraction-free workspace.
            </p>

            <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-gutter-sm sm:gap-gutter-md pt-gutter-sm w-full sm:w-auto">
              <button
                type="button"
                onClick={() => onNavigate('gallery')}
                className="w-full sm:w-auto inline-flex items-center justify-center px-gutter-lg py-2.5 sm:py-gutter-sm rounded bg-light-primary text-light-on-primary font-label text-[11px] sm:text-label-md uppercase tracking-wider transition-colors duration-state-change ease-state-change hover:opacity-90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
              >
                Explore Gallery
              </button>

              <button
                type="button"
                onClick={() => onNavigate('profile')}
                className="w-full sm:w-auto inline-flex items-center justify-center px-gutter-lg py-2.5 sm:py-gutter-sm rounded border border-light-outline-variant dark:border-zinc-700 bg-light-surface dark:bg-showcase text-light-on-surface dark:text-on-showcase font-label text-[11px] sm:text-label-md uppercase tracking-wider transition-colors duration-state-change ease-state-change hover:bg-light-surface-container-low dark:hover:border-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
              >
                Open Profile
              </button>
            </div>
          </div>

          {/* Right Column: Dark Showcase Interactive Canvas */}
          <div className="lg:col-span-6">
            <article className="rounded bg-showcase text-on-showcase p-gutter-md sm:p-gutter-lg flex flex-col gap-gutter-md sm:gap-gutter-lg border border-light-outline-variant dark:border-zinc-800">
              <header className="flex items-center justify-between gap-gutter-md border-b border-light-outline pb-gutter-md">
                <div className="flex items-center gap-gutter-sm">
                  <span
                    className="w-2 h-2 rounded-full bg-accent inline-block"
                    aria-hidden="true"
                  />
                  <span className="font-label text-[10px] sm:text-label-md text-on-showcase uppercase tracking-wider">
                    ELTRI // EXHIBITION 04
                  </span>
                </div>
                <span className="font-label text-[10px] sm:text-label-sm text-showcase-muted uppercase tabular-nums">
                  60 FPS · REALTIME
                </span>
              </header>

              {/* Procedural Canvas Layer */}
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
      <section className="border-t border-light-outline-variant dark:border-zinc-800 bg-light-surface dark:bg-light-on-background py-10 sm:py-14 lg:py-section transition-colors duration-state-change ease-state-change">
        <div className="max-w-7xl mx-auto px-5 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
            <div className="lg:col-span-7 flex flex-col gap-gutter-md">
              <span className="font-label text-[10px] sm:text-label-md text-light-primary dark:text-accent uppercase tracking-wider">
                PROFILE
              </span>
              <h2 className="font-headline text-xl sm:text-headline-lg-mobile lg:text-headline-lg text-light-on-surface dark:text-on-showcase text-balance">
                Your Creative Identity, Clearly Indexed.
              </h2>
              <p className="font-body text-xs sm:text-body-md text-light-on-surface-variant dark:text-showcase-muted max-w-prose text-pretty">
                Organize published works, technical specifications, and
                collaborator credits in one structured profile built for rapid
                inspection.
              </p>
            </div>
            <div className="lg:col-span-5">
              <a
                href="#profile"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('profile');
                }}
                className="rounded border border-light-outline-variant dark:border-zinc-800 bg-light-surface-container-low dark:bg-showcase p-gutter-lg flex flex-col gap-gutter-md transition-colors duration-state-change ease-state-change hover:border-light-primary dark:hover:border-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-primary"
              >
                <header className="flex items-center justify-between gap-gutter-md">
                  <div className="flex items-center gap-gutter-md">
                    <img
                      src="/images/logo.jpg"
                      alt="ELTRI logo"
                      className="w-12 h-12 rounded-full object-cover border border-light-outline-variant dark:border-zinc-700 shrink-0"
                    />
                    <div>
                      <h3 className="font-title text-sm sm:text-title-md text-light-on-surface dark:text-on-showcase">
                        ELTRI
                      </h3>
                      <p className="font-label text-[10px] sm:text-label-sm text-light-outline dark:text-showcase-muted uppercase">
                        @eltri · INDONESIA
                      </p>
                    </div>
                  </div>
                  <span className="material-symbols-outlined text-light-primary dark:text-accent">
                    arrow_forward
                  </span>
                </header>
                <p className="font-body text-xs sm:text-body-sm text-light-on-surface-variant dark:text-showcase-muted text-balance">
                  Pelajar SMK yang sedang mendalami teknologi, desain, dan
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
