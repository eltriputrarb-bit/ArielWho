import { EDUCATION_HISTORY } from '../data/eltriData';
import type { PageId } from '../types';

interface ProfilePageProps {
  onNavigate: (page: PageId) => void;
}

export function ProfilePage({ onNavigate }: ProfilePageProps) {
  const scrollToEducation = () => {
    const el = document.getElementById('riwayat-pendidikan');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <main id="profile-top" className="flex-1 animate-surface-enter">
      {/* Identity Hero Section */}
      <section className="max-w-7xl mx-auto px-5 lg:px-12 py-10 sm:py-14 lg:py-section">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg lg:gap-gutter-xl items-center">
          {/* Left: Identity Block */}
          <div className="lg:col-span-7 flex flex-col gap-gutter-lg items-start">
            <div className="inline-flex items-center gap-gutter-sm px-gutter-md py-gutter-xs rounded-full border border-light-outline-variant dark:border-zinc-700 bg-light-surface-container-low dark:bg-showcase">
              <span
                className="w-2 h-2 rounded-full bg-accent inline-block"
                aria-hidden="true"
              />
              <span className="font-label text-[10px] sm:text-label-md text-light-on-surface-variant dark:text-showcase-muted uppercase tracking-wider">
                PROFILE // CREATOR ARCHIVE
              </span>
            </div>

            <div className="flex items-center gap-gutter-md sm:gap-gutter-lg">
              <img
                src="/images/logo.jpg"
                alt="ELTRI logo"
                className="w-12 h-12 sm:w-16 sm:h-16 rounded-full object-cover border border-light-outline-variant dark:border-zinc-700 shrink-0"
              />
              <div className="flex flex-col gap-gutter-xs">
                <h1 className="font-display text-2xl sm:text-display-lg-mobile lg:text-headline-lg text-light-on-surface dark:text-on-showcase text-balance">
                  ELTRI
                </h1>
                <p className="font-label text-[10px] sm:text-label-md text-light-outline dark:text-showcase-muted uppercase tracking-wider">
                  @ELTRI · INDONESIA
                </p>
              </div>
            </div>

            <p className="font-body text-xs sm:text-body-md text-light-on-surface-variant dark:text-showcase-muted max-w-prose text-pretty">
              Pelajar SMK yang sedang mendalami teknologi, desain, dan
              fotografi—mencatat proses belajar serta berbagai karya selama masa
              sekolah.
            </p>

            <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-gutter-sm sm:gap-gutter-md w-full sm:w-auto">
              <button
                type="button"
                onClick={scrollToEducation}
                className="w-full sm:w-auto inline-flex items-center justify-center px-gutter-lg py-2.5 sm:py-gutter-sm rounded bg-light-primary text-light-on-primary font-label text-[11px] sm:text-label-md uppercase tracking-wider transition-colors duration-state-change ease-state-change hover:opacity-90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
              >
                Riwayat Pendidikan
              </button>
              <button
                type="button"
                onClick={() => onNavigate('gallery')}
                className="w-full sm:w-auto inline-flex items-center justify-center px-gutter-lg py-2.5 sm:py-gutter-sm rounded border border-light-outline-variant dark:border-zinc-700 bg-light-surface dark:bg-showcase text-light-on-surface dark:text-on-showcase font-label text-[11px] sm:text-label-md uppercase tracking-wider transition-colors duration-state-change ease-state-change hover:bg-light-surface-container-low dark:hover:border-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
              >
                Lihat Gallery
              </button>
            </div>
          </div>

          {/* Right: Dark Showcase Summary Card */}
          <div className="lg:col-span-5">
            <article className="rounded bg-showcase text-on-showcase p-5 sm:p-gutter-lg lg:p-gutter-xl flex flex-col gap-gutter-md sm:gap-gutter-lg border border-light-outline-variant dark:border-zinc-800">
              <header className="flex items-center justify-between gap-gutter-md border-b border-light-outline pb-gutter-md">
                <div className="flex items-center gap-gutter-sm">
                  <span
                    className="w-2 h-2 rounded-full bg-accent inline-block"
                    aria-hidden="true"
                  />
                  <span className="font-label text-[10px] sm:text-label-md text-on-showcase uppercase tracking-wider">
                    RINGKASAN PROFIL
                  </span>
                </div>
                <span className="font-label text-[10px] sm:text-label-sm text-accent uppercase tabular-nums">
                  AKTIF · 2026
                </span>
              </header>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
                <div className="rounded border border-light-outline p-gutter-md flex flex-col gap-gutter-xs">
                  <span className="font-label text-[10px] sm:text-label-sm text-showcase-muted uppercase">
                    PENDIDIKAN
                  </span>
                  <span className="font-headline text-lg sm:text-headline-md text-on-showcase tabular-nums">
                    3 Jenjang
                  </span>
                </div>
                <div className="rounded border border-light-outline p-gutter-md flex flex-col gap-gutter-xs">
                  <span className="font-label text-[10px] sm:text-label-sm text-showcase-muted uppercase">
                    RENTANG TAHUN
                  </span>
                  <span className="font-headline text-lg sm:text-headline-md text-on-showcase tabular-nums">
                    2014–2026
                  </span>
                </div>
              </div>

              <footer className="pt-gutter-md border-t border-light-outline flex items-center justify-between gap-gutter-md">
                <div>
                  <p className="font-title text-sm sm:text-title-md text-on-showcase">
                    SMK XXXXX XXX
                  </p>
                  <p className="font-body text-xs sm:text-body-sm text-showcase-muted">
                    Pendidikan Terkini · 2023 - 2026
                  </p>
                </div>
                <span className="material-symbols-outlined text-accent text-title-md">
                  school
                </span>
              </footer>
            </article>
          </div>
        </div>
      </section>

      {/* Riwayat Pendidikan Section */}
      <section
        id="riwayat-pendidikan"
        className="border-t border-light-outline-variant dark:border-zinc-800 bg-light-surface-container-low dark:bg-zinc-950/60 py-10 sm:py-14 lg:py-section transition-colors duration-state-change ease-state-change"
      >
        <div className="max-w-7xl mx-auto px-5 lg:px-12 flex flex-col gap-gutter-lg lg:gap-gutter-xl">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md">
            <div className="flex flex-col gap-gutter-xs">
              <span className="font-label text-[10px] sm:text-label-md text-light-primary dark:text-accent uppercase tracking-wider">
                RIWAYAT PENDIDIKAN
              </span>
              <h2 className="font-headline text-xl sm:text-headline-lg-mobile lg:text-headline-lg text-light-on-surface dark:text-on-showcase">
                Jejak Akademik
              </h2>
            </div>
            <p className="font-body text-xs sm:text-body-sm text-light-on-surface-variant dark:text-showcase-muted max-w-prose text-balance">
              Rekam jejak pendidikan formal dari tingkat dasar hingga menengah
              kejuruan.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg items-stretch">
            {EDUCATION_HISTORY.map((edu) => (
              <article
                key={edu.id}
                className={`h-full rounded border bg-light-surface dark:bg-showcase p-gutter-lg flex flex-col justify-between gap-gutter-lg transition-colors duration-state-change ease-state-change ${
                  edu.isCurrent
                    ? 'border-light-primary'
                    : 'border-light-outline-variant dark:border-zinc-800'
                }`}
              >
                <div className="flex flex-col gap-gutter-md">
                  <div className="flex items-center justify-between gap-gutter-sm">
                    <span
                      className={`inline-flex items-center gap-gutter-xs px-gutter-sm py-gutter-xs rounded-full font-label text-[10px] sm:text-label-sm uppercase tabular-nums ${
                        edu.isCurrent
                          ? 'bg-light-primary-container dark:bg-light-primary/20 text-light-on-primary-container dark:text-accent'
                          : 'bg-light-surface-container dark:bg-zinc-800 text-light-on-surface-variant dark:text-showcase-muted'
                      }`}
                    >
                      {edu.period}
                    </span>
                    <span
                      className={`material-symbols-outlined text-title-md ${
                        edu.isCurrent
                          ? 'text-light-primary dark:text-accent'
                          : 'text-light-outline dark:text-showcase-muted'
                      }`}
                    >
                      {edu.icon}
                    </span>
                  </div>
                  <header className="flex flex-col gap-gutter-xs">
                    <span
                      className={`font-label text-[10px] sm:text-label-sm uppercase tracking-wider ${
                        edu.isCurrent
                          ? 'text-light-primary dark:text-accent'
                          : 'text-light-outline dark:text-showcase-muted'
                      }`}
                    >
                      {edu.level}
                    </span>
                    <h3 className="font-title text-sm sm:text-title-md text-light-on-surface dark:text-on-showcase">
                      {edu.school}
                    </h3>
                  </header>
                </div>
                <footer className="pt-gutter-sm border-t border-light-outline-variant dark:border-zinc-800 flex items-center justify-between">
                  <span className="font-label text-[10px] sm:text-label-sm text-light-outline dark:text-showcase-muted uppercase">
                    {edu.statusLabel}
                  </span>
                  <span
                    className={`font-label text-[10px] sm:text-label-sm uppercase tabular-nums ${
                      edu.isCurrent
                        ? 'text-light-primary dark:text-accent'
                        : 'text-light-on-surface-variant dark:text-showcase-muted'
                    }`}
                  >
                    {edu.statusValue}
                  </span>
                </footer>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
