import React from 'react';

/** Ayne logo exported from Figma (13 Site / Ayne → Nav → Logo). */
export const Logo: React.FC<{ dark?: boolean; suffix?: string }> = ({ dark, suffix }) => (
  <span style={{ display: 'inline-flex', alignItems: 'center', gap: 10 }}>
    <img
      src={dark ? '/assets/ayne-logo-dark.svg' : '/assets/ayne-logo.svg'}
      alt="Ayne"
      height={22}
      style={{ height: 22, width: 'auto' }}
    />
    {suffix && (
      <span style={{ fontSize: 13, fontWeight: 500, color: 'var(--fleet-eyebrow)' }}>{suffix}</span>
    )}
  </span>
);
