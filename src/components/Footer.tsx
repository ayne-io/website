import React from 'react';
import { Logo } from './Logo';

interface FooterProps {
  onNavigate: (page: 'site' | 'fleet', hash?: string) => void;
  onOpenContact: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate, onOpenContact }) => {
  return (
    <footer
      style={{
        backgroundColor: 'var(--dark-bg)',
        color: 'var(--dark-text-primary)',
      }}
    >
      <div
        className="container"
        style={{
          paddingTop: 72,
          paddingBottom: 40,
          display: 'flex',
          flexDirection: 'column',
          gap: 64,
        }}
      >
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-start',
            flexWrap: 'wrap',
            gap: 48,
          }}
        >
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <button
              type="button"
              onClick={() => onNavigate('site')}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 8,
                background: 'none',
                border: 'none',
                padding: 0,
                cursor: 'pointer',
                color: 'var(--dark-text-primary)',
              }}
            >
              <Logo dark />
            </button>
            <p className="t-eyebrow" style={{ color: 'var(--dark-text-muted)', fontWeight: 400 }}>
              Mirroring the physical world.
            </p>
          </div>

          <div
            style={{
              display: 'flex',
              gap: 64,
              flexWrap: 'wrap',
            }}
          >
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              <span className="t-label" style={{ color: 'var(--dark-text-muted)' }}>
                Products
              </span>
              <button
                type="button"
                onClick={() => onNavigate('fleet')}
                className="t-eyebrow"
                style={{
                  background: 'none',
                  border: 'none',
                  padding: 0,
                  cursor: 'pointer',
                  color: 'var(--dark-text-primary)',
                  textAlign: 'left',
                  fontWeight: 400,
                }}
              >
                Ayne Fleet
              </button>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              <span className="t-label" style={{ color: 'var(--dark-text-muted)' }}>
                Company
              </span>
              <button
                type="button"
                onClick={() => onNavigate('site', 'what-ayne-is')}
                className="t-eyebrow"
                style={{
                  background: 'none',
                  border: 'none',
                  padding: 0,
                  cursor: 'pointer',
                  color: 'var(--dark-text-primary)',
                  textAlign: 'left',
                  fontWeight: 400,
                }}
              >
                What we do
              </button>
              <button
                type="button"
                onClick={() => onNavigate('site', 'what-is-a-twin')}
                className="t-eyebrow"
                style={{
                  background: 'none',
                  border: 'none',
                  padding: 0,
                  cursor: 'pointer',
                  color: 'var(--dark-text-primary)',
                  textAlign: 'left',
                  fontWeight: 400,
                }}
              >
                About
              </button>
              <button
                type="button"
                onClick={onOpenContact}
                className="t-eyebrow"
                style={{
                  background: 'none',
                  border: 'none',
                  padding: 0,
                  cursor: 'pointer',
                  color: 'var(--dark-text-primary)',
                  textAlign: 'left',
                  fontWeight: 400,
                }}
              >
                Contact
              </button>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              <span className="t-label" style={{ color: 'var(--dark-text-muted)' }}>
                Legal
              </span>
              <a
                href="#privacy"
                onClick={(e) => e.preventDefault()}
                className="t-eyebrow"
                style={{ color: 'var(--dark-text-primary)', fontWeight: 400 }}
              >
                Privacy
              </a>
              <a
                href="#terms"
                onClick={(e) => e.preventDefault()}
                className="t-eyebrow"
                style={{ color: 'var(--dark-text-primary)', fontWeight: 400 }}
              >
                Terms
              </a>
            </div>
          </div>
        </div>

        <div
          style={{
            borderTop: '1px solid var(--dark-border-decorative)',
            paddingTop: 24,
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: 16,
          }}
        >
          <span className="t-label" style={{ color: 'var(--dark-text-muted)' }}>
            © 2026 Ayne
          </span>
          <span className="t-label" style={{ color: 'var(--dark-text-muted)' }}>
            Operate with eyes open.
          </span>
        </div>
      </div>
    </footer>
  );
};
