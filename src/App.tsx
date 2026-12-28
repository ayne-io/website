import React, { useEffect, useState } from 'react';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { ContactModal } from './components/ContactModal';
import { HomePage } from './pages/HomePage';
import { FleetPage } from './pages/FleetPage';

const SEO_BY_PAGE = {
  site: {
    title: 'Ayne — Operate with eyes open',
    description:
      'We mirror the physical world into data you can trust. Ayne turns vehicles, kitchens, buildings, and farms into live digital twins backed by evidence.',
    url: 'https://ayne.io/',
  },
  fleet: {
    title: 'Ayne Fleet — Every car in your fleet, mirrored live',
    description:
      'A connected device gives each car a digital twin: location, mileage, battery, fault codes and service status in one place. Built for car-rental fleets.',
    url: 'https://ayne.io/fleet',
  },
} as const;

function setMeta(selector: string, attr: string, value: string) {
  const el = document.querySelector(selector);
  if (el) el.setAttribute(attr, value);
}

export const App: React.FC = () => {
  const [page, setPage] = useState<'site' | 'fleet'>(() =>
    window.location.pathname === '/fleet' || window.location.hash === '#/fleet' ? 'fleet' : 'site',
  );
  const [contactOpen, setContactOpen] = useState(false);

  useEffect(() => {
    const seo = SEO_BY_PAGE[page];
    document.title = seo.title;
    setMeta('meta[name="description"]', 'content', seo.description);
    setMeta('link[rel="canonical"]', 'href', seo.url);
    setMeta('meta[property="og:url"]', 'content', seo.url);
    setMeta('meta[property="og:title"]', 'content', seo.title);
    setMeta('meta[property="og:description"]', 'content', seo.description);
    setMeta('meta[name="twitter:title"]', 'content', seo.title);
    setMeta('meta[name="twitter:description"]', 'content', seo.description);
  }, [page]);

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
