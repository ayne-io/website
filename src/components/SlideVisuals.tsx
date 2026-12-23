import React from 'react';
import { PlatformLayer } from '../data/ayneData';

const ROW_BASE: React.CSSProperties = {
  height: 58,
  borderRadius: 10,
  padding: '0 18px',
  display: 'flex',
  alignItems: 'center',
  fontSize: 14,
  background: 'var(--surface)',
};

export const TwinStepVisual: React.FC<{ stepId: string }> = ({ stepId }) => {
  const panel: React.CSSProperties = {
    background: 'var(--bg)',
    border: '1px solid var(--border-decorative)',
    borderRadius: 16,
    padding: 28,
    width: '100%',
    maxWidth: 432,
    minHeight: 269,
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    gap: 12,
  };

  if (stepId === 'senses') {
    return (
      <div style={panel}>
        <div style={{ ...ROW_BASE, border: '1.5px solid var(--text-primary)', fontWeight: 500 }}>
          Live feed · Active
        </div>
        <div style={{ ...ROW_BASE, border: '1px solid var(--border-decorative)', color: 'var(--text-muted)' }}>
          Signal 02 · Streaming
        </div>
        <div style={{ ...ROW_BASE, border: '1px solid var(--border-decorative)', color: 'var(--text-muted)' }}>
          Signal 03 · Connected
        </div>
      </div>
    );
  }

  if (stepId === 'remembers') {
    const rows = [
      { label: '09:14 · State recorded', active: false },
      { label: '11:42 · Threshold shift', active: true },
      { label: '14:05 · Event verified', active: false },
    ];
    return (
      <div style={{ ...panel, paddingLeft: 56, position: 'relative' }}>
        <span
          style={{
            position: 'absolute',
            left: 32,
            top: 56,
            bottom: 56,
            width: 1,
            background: 'var(--border-decorative)',
          }}
        />
        {rows.map((r) => (
          <div key={r.label} style={{ position: 'relative' }}>
            <span
              style={{
                position: 'absolute',
                left: r.active ? -28 : -26.5,
                top: '50%',
                transform: 'translateY(-50%)',
                width: r.active ? 9 : 6,
                height: r.active ? 9 : 6,
                borderRadius: '50%',
                background: r.active ? 'var(--text-primary)' : '#c3c9ce',
              }}
            />
            <div
              style={{
                ...ROW_BASE,
                border: r.active ? '1.5px solid var(--text-primary)' : '1px solid var(--border-decorative)',
                color: r.active ? 'var(--text-primary)' : 'var(--text-muted)',
                fontWeight: r.active ? 500 : 400,
              }}
            >
              {r.label}
            </div>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div style={{ ...panel, alignItems: 'stretch', gap: 0 }}>
      <div
        style={{
          background: 'var(--dark-bg)',
          color: 'var(--dark-text-primary)',
          borderRadius: 12,
          padding: '18px 20px',
          display: 'flex',
          flexDirection: 'column',
          gap: 8,
        }}
      >
        <span style={{ fontSize: 14, fontWeight: 500 }}>Tip · Investigate recurring variance</span>
        <span style={{ fontSize: 13, color: 'var(--dark-text-muted)' }}>Linked to 11:42 raw sensor reading</span>
      </div>
      <div style={{ alignSelf: 'center', width: 1, height: 26, background: 'var(--text-primary)', position: 'relative' }}>
        <span
          style={{
            position: 'absolute',
            bottom: -3,
            left: -2.5,
            width: 6,
            height: 6,
            borderRadius: '50%',
            background: 'var(--text-primary)',
          }}
        />
      </div>
      <div style={{ ...ROW_BASE, border: '1px solid var(--border-decorative)', color: 'var(--text-muted)', fontSize: 13 }}>
        Raw reading · 11:42 · Threshold shift
      </div>
    </div>
  );
};

/**
 * Matches the "Focus: L1–L4" frames: 440×492, four 118px rounded squares rotated 45°
 * stacked 70px apart, a guide line from each centre to the right edge.
 * Rendered as responsive SVG so it scales cleanly on mobile with zero overflow.
 */
export const LayerStackDiagram: React.FC<{ activeLayer: PlatformLayer['id']; caption?: string }> = ({
  activeLayer,
  caption = 'Scroll focuses each layer',
}) => {
  const order: PlatformLayer['id'][] = ['L4', 'L3', 'L2', 'L1'];
  const CX = 240;
  const TOP = 128;
  const STEP = 70;
  const SIDE = 118;

  return (
    <svg
      className="layer-diagram"
      viewBox="0 0 440 468"
      fill="none"
      aria-hidden="true"
    >
      {[...order].reverse().map((id) => {
        const i = order.indexOf(id);
        const active = id === activeLayer;
        const cy = TOP + i * STEP;
        return (
          <g key={id} transform={`rotate(45 ${CX} ${cy})`}>
            <rect
              x={CX - SIDE / 2}
              y={cy - SIDE / 2}
              width={SIDE}
              height={SIDE}
              rx={22}
              fill={active ? '#111315' : '#F3F4F4'}
              stroke={active ? '#111315' : '#6B7279'}
              strokeWidth={1.25}
              style={{ transition: 'fill 0.25s ease, stroke 0.25s ease' }}
            />
          </g>
        );
      })}
      {order.map((id, i) => {
        const active = id === activeLayer;
        const cy = TOP + i * STEP;
        return (
          <line
            key={`${id}-line`}
            x1={CX + 18}
            y1={cy}
            x2={420}
            y2={cy}
            stroke={active ? '#5D646B' : '#D6DADD'}
            strokeWidth={1}
            style={{ transition: 'stroke 0.25s ease' }}
          />
        );
      })}
      <text
        x={CX}
        y={446}
        textAnchor="middle"
        fill="#5D646B"
        fontSize="14"
        fontFamily="Inter, -apple-system, BlinkMacSystemFont, sans-serif"
      >
        {caption}
      </text>
    </svg>
  );
};

export { UseCaseDiagram } from './UseCaseDiagram';
