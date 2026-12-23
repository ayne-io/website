import React, { useEffect, useState } from 'react';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { ContactModal } from './components/ContactModal';
import { HomePage } from './pages/HomePage';
import { FleetPage } from './pages/FleetPage';

export const App: React.FC = () => {
  const [page, setPage] = useState<'site' | 'fleet'>(() =>
    window.location.pathname === '/fleet' || window.location.hash === '#/fleet' ? 'fleet' : 'site',
  );
  const [contactOpen, setContactOpen] = useState(false);

  useEffect(() => {
    const onPopState = () => {
      setPage(window.location.pathname === '/fleet' ? 'fleet' : 'site');
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const handleNavigate = (target: 'site' | 'fleet', hash?: string) => {
    const nextPath = target === 'fleet' ? '/fleet' : '/';
    if (window.location.pathname !== nextPath) {
      window.history.pushState({}, '', nextPath);
    }
    setPage(target);

    if (hash) {
      setTimeout(() => {
        const el = document.getElementById(hash);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 40);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <>
      <Navbar
        variant={page}
        onNavigate={handleNavigate}
        onOpenContact={() => setContactOpen(true)}
      />
      {page === 'site' ? (
        <HomePage onNavigate={handleNavigate} onOpenContact={() => setContactOpen(true)} />
      ) : (
        <FleetPage onNavigate={handleNavigate} />
      )}
      <Footer onNavigate={handleNavigate} onOpenContact={() => setContactOpen(true)} />
      <ContactModal open={contactOpen} onClose={() => setContactOpen(false)} />

      <style>{`
        @media (max-width: 960px) {
          .hero-grid,
          .two-col-card,
          .mirror-stage-grid,
          .admin-frame {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </>
  );
};

export default App;
