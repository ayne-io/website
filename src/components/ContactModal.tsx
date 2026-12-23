import React, { useState } from 'react';

interface ContactModalProps {
  open: boolean;
  onClose: () => void;
}

export const ContactModal: React.FC<ContactModalProps> = ({ open, onClose }) => {
  const [name, setName] = useState('');
  const [operation, setOperation] = useState('');
  const [contact, setContact] = useState('');
  const [submitted, setSubmitted] = useState(false);

  if (!open) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!contact.trim()) return;
    setSubmitted(true);
  };

  const resetAndClose = () => {
    setSubmitted(false);
    setName('');
    setOperation('');
    setContact('');
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="contact-modal-title"
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 100,
        backgroundColor: 'rgba(17, 19, 21, 0.56)',
        backdropFilter: 'blur(4px)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 24,
      }}
      onClick={resetAndClose}
    >
      <div
        style={{
          backgroundColor: 'var(--surface)',
          borderRadius: 'var(--radius-l)',
          border: '1px solid var(--border-decorative)',
          width: '100%',
          maxWidth: 460,
          padding: 32,
          boxShadow: '0 24px 64px rgba(17, 19, 21, 0.18)',
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-start',
            marginBottom: 16,
          }}
        >
          <div>
            <h2 id="contact-modal-title" className="t-title">
              Talk to us
            </h2>
            <p className="t-eyebrow" style={{ color: 'var(--text-muted)', marginTop: 6, fontWeight: 400 }}>
              Tell us what you run. A 20-minute conversation is enough to see if we can help.
            </p>
          </div>
          <button
            type="button"
            onClick={resetAndClose}
            aria-label="Close"
            style={{
              background: 'none',
              border: 'none',
              fontSize: 20,
              cursor: 'pointer',
              color: 'var(--text-muted)',
              padding: 4,
              lineHeight: 1,
            }}
          >
            ×
          </button>
        </div>

        {submitted ? (
          <div style={{ paddingTop: 12 }}>
            <p className="t-body" style={{ color: 'var(--status-success)', fontWeight: 500 }}>
              Request noted. We will reach out shortly.
            </p>
            <button
              type="button"
              onClick={resetAndClose}
              className="btn btn-primary"
              style={{ width: '100%', marginTop: 20 }}
            >
              Done
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <label style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
              <span className="t-label" style={{ color: 'var(--text-muted)' }}>
                Company
              </span>
              <input
                type="text"
                placeholder="Your company or operation"
                value={name}
                onChange={(e) => setName(e.target.value)}
                style={{
                  height: 44,
                  padding: '0 14px',
                  borderRadius: 'var(--radius-s)',
                  border: '1px solid var(--border-decorative)',
                  fontSize: 14,
                  outline: 'none',
                }}
              />
            </label>
            <label style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
              <span className="t-label" style={{ color: 'var(--text-muted)' }}>
                What you mirror
              </span>
              <input
                type="text"
                placeholder="Vehicles, kitchens, buildings, farms..."
                value={operation}
                onChange={(e) => setOperation(e.target.value)}
                style={{
                  height: 44,
                  padding: '0 14px',
                  borderRadius: 'var(--radius-s)',
                  border: '1px solid var(--border-decorative)',
                  fontSize: 14,
                  outline: 'none',
                }}
              />
            </label>
            <label style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
              <span className="t-label" style={{ color: 'var(--text-muted)' }}>
                Email or WhatsApp
              </span>
              <input
                type="text"
                required
                placeholder="How should we reach you?"
                value={contact}
                onChange={(e) => setContact(e.target.value)}
                style={{
                  height: 44,
                  padding: '0 14px',
                  borderRadius: 'var(--radius-s)',
                  border: '1px solid var(--border-decorative)',
                  fontSize: 14,
                  outline: 'none',
                }}
              />
            </label>
            <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: 4 }}>
              Book a 20-minute conversation
            </button>
          </form>
        )}
      </div>
    </div>
  );
};
