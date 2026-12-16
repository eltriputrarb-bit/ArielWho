import { useEffect, useState } from 'react';
import { Footer } from './components/Footer';
import { Navbar } from './components/Navbar';
import { GalleryPage } from './pages/GalleryPage';
import { HomePage } from './pages/HomePage';
import { ProfilePage } from './pages/ProfilePage';
import type { PageId } from './types';

function getPageFromHash(): PageId {
  const hash = window.location.hash.replace('#', '');
  if (hash === 'gallery' || hash === 'gallery-top') return 'gallery';
  if (hash === 'profile' || hash === 'profile-top') return 'profile';
  return 'home';
}

function getInitialTheme(): boolean {
  try {
    return window.localStorage.getItem('eltri-theme') === 'dark';
  } catch {
    return false;
  }
}

export function App() {
  const [activePage, setActivePage] = useState<PageId>(() => getPageFromHash());
  const [isDark, setIsDark] = useState<boolean>(() => getInitialTheme());

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      window.localStorage.setItem('eltri-theme', isDark ? 'dark' : 'light');
    } catch {
      // Ignore storage errors
    }
  }, [isDark]);

  useEffect(() => {
    const onHashChange = () => {
      setActivePage(getPageFromHash());
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    const titles: Record<PageId, string> = {
      home: 'ELTRI — Curated Gallery & Profile',
      gallery: 'ELTRI — Gallery',
      profile: 'ELTRI — Profile',
    };
    document.title = titles[activePage];
  }, [activePage]);

  const handleNavigate = (page: PageId) => {
    setActivePage(page);
    window.location.hash = page === 'home' ? '' : page;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col bg-light-surface dark:bg-light-on-background transition-colors duration-state-change ease-state-change">
      <Navbar
        activePage={activePage}
        onNavigate={handleNavigate}
        isDark={isDark}
        onToggleTheme={() => setIsDark((prev) => !prev)}
      />

      {activePage === 'home' && <HomePage onNavigate={handleNavigate} />}
      {activePage === 'gallery' && <GalleryPage />}
      {activePage === 'profile' && <ProfilePage onNavigate={handleNavigate} />}

      <Footer activePage={activePage} onNavigate={handleNavigate} />
    </div>
  );
}

export default App;
