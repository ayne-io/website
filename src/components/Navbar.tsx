import React, { useEffect, useState } from 'react';
import { Logo } from './Logo';

interface NavbarProps {
  variant: 'site' | 'fleet';
  onNavigate: (page: 'site' | 'fleet', hash?: string) => void;
  onOpenContact: () => void;
}

const SITE_LINKS = [
  ['What is a twin', 'what-is-a-twin'],
  ['What Ayne is', 'what-ayne-is'],
  ['Use cases', 'use-cases'],
  ['Lines', 'lines'],
  ['FAQ', 'faq'],
];

const FLEET_LINKS = [
  ['Monitoring', 'monitoring'],
  ['Admin panel', 'admin-panel'],
  ['Reports', 'reports'],
  ['Pilots', 'pilots'],
];

export const Navbar: React.FC<NavbarProps> = ({ variant, onNavigate, onOpenContact }) => {
  const [open, setOpen] = useState(false);
  const isFleet = variant === 'fleet';
  const links = isFleet ? FLEET_LINKS : SITE_LINKS;

  useEffect(() => setOpen(false), [variant]);

  const cta = isFleet ? (
    <a href="#pilots" className="btn btn-fleet btn-sm" onClick={() => setOpen(false)}>
      Book a conversation
    </a>
  ) : (
    <button
      type="button"
      className="btn btn-primary btn-sm"
      onClick={() => {
        setOpen(false);
        onOpenContact();
      }}
    >
      Talk to us
    </button>
  );

  return (
    <header className="nav">
      <div className="container nav-inner">
        <button
          type="button"
          onClick={() => onNavigate('site')}
          style={{ background: 'none', border: 'none', padding: 0, cursor: 'pointer' }}
          aria-label="Ayne home"
        >
          <Logo suffix={isFleet ? 'Fleet' : undefined} />
        </button>

        <nav className="nav-links" aria-label="Primary">
          {links.map(([label, id]) => (
            <a key={id} href={`#${id}`} className="nav-link">
              {label}
            </a>
          ))}
          {cta}
        </nav>

        <button
          type="button"
          className="nav-burger"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#111315" strokeWidth="2" strokeLinecap="round">
            {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
          </svg>
        </button>
      </div>

      <nav className={`nav-mobile${open ? ' open' : ''}`} aria-label="Mobile">
        {links.map(([label, id]) => (
          <a key={id} href={`#${id}`} className="nav-link" onClick={() => setOpen(false)}>
            {label}
          </a>
        ))}
        {cta}
      </nav>
    </header>
  );
};
