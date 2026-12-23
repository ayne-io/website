import React from 'react';

const bar = (w: string | number, c: string, h = 8): React.CSSProperties => ({
  height: h,
  width: w,
  borderRadius: h / 2,
  background: c,
});

const panel: React.CSSProperties = {
  width: 328,
  maxWidth: '100%',
  minHeight: 196,
  borderRadius: 14,
  background: 'var(--bg)',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  padding: 18,
  position: 'relative',
};

export const UseCaseDiagram: React.FC<{ id: string }> = ({ id }) => {
  switch (id) {
    case 'uc-01':
      return (
        <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
          <div style={{ width: 132, padding: '18px 14px', borderRadius: 14, background: 'var(--bg)', display: 'flex', flexDirection: 'column', gap: 10 }}>
            <span className="t-label" style={{ color: 'var(--text-muted)' }}>Before</span>
            <div style={bar('65%', '#d6dadd')} />
            <div style={bar('90%', '#8d949b')} />
            <div style={bar('55%', '#d6dadd')} />
          </div>
          <span style={{ color: 'var(--text-muted)', fontSize: 18 }}>→</span>
          <div style={{ width: 132, padding: '18px 14px', borderRadius: 14, background: 'var(--surface)', border: '1.5px solid var(--text-primary)', display: 'flex', flexDirection: 'column', gap: 10 }}>
            <span className="t-label">What-If</span>
            <div style={bar('95%', '#111315')} />
            <div style={bar('75%', '#5d646b')} />
            <div style={bar('85%', '#111315')} />
          </div>
        </div>
      );

    case 'uc-02':
      return (
        <div style={{ ...panel, alignItems: 'flex-end', gap: 12, paddingTop: 64 }}>
          <div style={{ position: 'absolute', left: 18, right: 18, top: 50, borderTop: '1.5px solid var(--text-muted)' }}>
            <span style={{ position: 'absolute', left: 0, top: -18, fontSize: 11, color: 'var(--text-muted)' }}>Threshold</span>
            <span style={{ position: 'absolute', right: 40, top: -24, fontSize: 11, fontWeight: 500 }}>Early warning</span>
          </div>
          {[32, 42, 62, 92, 118].map((h, i) => (
            <div key={i} style={{ flex: 1, height: h, borderRadius: 6, background: i === 3 ? 'var(--text-primary)' : '#d6dadd', position: 'relative' }}>
              {i === 3 && (
                <span style={{ position: 'absolute', top: -14, left: '50%', transform: 'translateX(-50%)', width: 9, height: 9, borderRadius: '50%', background: 'var(--text-primary)' }} />
              )}
            </div>
          ))}
        </div>
      );

    case 'uc-03':
      return (
        <div style={{ ...panel, flexDirection: 'column', alignItems: 'stretch', gap: 8 }}>
          {[
            { label: 'Node 01 · Live state', active: false },
            { label: 'Node 02 · Alert active', active: true },
            { label: 'Node 03 · Live state', active: false },
          ].map((r) => (
            <div
              key={r.label}
              style={{
                background: 'var(--surface)',
                border: r.active ? '1.5px solid var(--text-primary)' : '1px solid var(--border-decorative)',
                borderRadius: 10,
                padding: '11px 14px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                fontSize: 12,
                color: r.active ? 'var(--text-primary)' : 'var(--text-muted)',
                fontWeight: r.active ? 500 : 400,
              }}
            >
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
                <span style={{ width: 7, height: 7, borderRadius: '50%', background: r.active ? 'var(--text-primary)' : '#c7cdd2' }} />
                {r.label}
              </span>
              {r.active && <span style={{ width: 30, height: 14, borderRadius: 999, background: 'var(--text-primary)' }} />}
            </div>
          ))}
        </div>
      );

    case 'uc-04':
      return (
        <div style={panel}>
          <div style={{ width: '100%', background: 'var(--surface)', border: '1px solid var(--text-primary)', borderRadius: 10, padding: 16, display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 16 }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              <span style={{ fontSize: 11, color: 'var(--text-muted)' }}>Boundary OK</span>
              <span style={{ width: 7, height: 7, borderRadius: '50%', background: '#c7cdd2' }} />
              <div style={{ display: 'flex', gap: 28 }}>
                <span style={{ width: 7, height: 7, borderRadius: '50%', background: '#c7cdd2' }} />
                <span style={{ width: 7, height: 7, borderRadius: '50%', background: '#c7cdd2' }} />
              </div>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 10 }}>
              <span style={{ fontSize: 11, fontWeight: 500 }}>Anomaly flagged</span>
              <div style={{ width: 44, height: 44, borderRadius: '50%', border: '1.5px solid var(--text-primary)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <span style={{ width: 14, height: 14, borderRadius: '50%', background: 'var(--text-primary)' }} />
              </div>
              <div style={bar(64, '#111315', 6)} />
            </div>
          </div>
        </div>
      );

    case 'uc-05':
      return (
        <div style={{ width: 320, maxWidth: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          <div style={{ width: '100%', background: 'var(--dark-bg)', color: 'var(--dark-text-primary)', borderRadius: 12, padding: '16px 20px', display: 'flex', flexDirection: 'column', gap: 10 }}>
            <span style={{ fontSize: 12, fontWeight: 500 }}>Tip · Inspect abnormal load</span>
            <div style={bar('75%', '#5d646b', 6)} />
            <div style={bar('50%', '#3c444c', 6)} />
          </div>
          <div style={{ width: 1.5, height: 24, background: 'var(--text-primary)' }} />
          <div style={{ background: 'var(--surface)', border: '1px solid var(--border-decorative)', borderRadius: 10, padding: '10px 18px', fontSize: 11, color: 'var(--text-muted)', display: 'inline-flex', alignItems: 'center', gap: 8 }}>
            <span style={{ width: 10, height: 10, borderRadius: 3, background: 'var(--text-primary)' }} />
            Evidence · L1-L3 trace
          </div>
        </div>
      );

    case 'uc-06':
      return (
        <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
          <div style={{ width: 124, padding: 12, borderRadius: 12, background: 'var(--bg)', display: 'flex', flexDirection: 'column', gap: 8 }}>
            <div style={{ height: 22, borderRadius: 6, background: 'var(--surface)' }} />
            <div style={{ height: 22, borderRadius: 6, background: 'var(--surface)' }} />
            <div style={{ height: 22, borderRadius: 6, background: '#d6dadd' }} />
            <span style={{ fontSize: 10, color: 'var(--text-muted)', textAlign: 'center' }}>L1-L4 Stack</span>
          </div>
          <span style={{ color: 'var(--text-muted)', fontSize: 18 }}>→</span>
          <div style={{ width: 132, padding: 14, borderRadius: 12, background: 'var(--surface)', border: '1px solid var(--text-primary)', display: 'flex', flexDirection: 'column', gap: 10 }}>
            <span style={{ fontSize: 10, fontWeight: 500 }}>{'{ API }'} Endpoint</span>
            <div style={{ height: 22, borderRadius: 6, background: 'var(--text-primary)' }} />
            <div style={bar('75%', '#5d646b', 6)} />
            <div style={bar('50%', '#d6dadd', 6)} />
          </div>
        </div>
      );

    case 'uc-07':
      return (
        <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
          <div style={{ width: 132, padding: 14, borderRadius: 14, background: 'var(--surface)', border: '1px solid var(--border-decorative)', display: 'flex', flexDirection: 'column', gap: 10 }}>
            <span style={{ fontSize: 10, color: 'var(--text-muted)' }}>09:00 · Verified</span>
            <div style={{ height: 42, borderRadius: 8, background: '#ecefee' }} />
            <div style={bar('75%', '#c7cdd2', 7)} />
            <div style={bar('55%', '#d6dadd', 7)} />
          </div>
          <span style={{ color: 'var(--text-muted)', fontSize: 18 }}>→</span>
          <div style={{ width: 132, padding: 14, borderRadius: 14, background: 'var(--surface)', border: '1px solid var(--text-primary)', display: 'flex', flexDirection: 'column', gap: 10 }}>
            <span style={{ fontSize: 10, fontWeight: 500 }}>17:45 · Verified</span>
            <div style={{ height: 42, borderRadius: 8, background: 'var(--bg)' }} />
            <div style={bar('85%', '#111315', 7)} />
            <div style={bar('65%', '#5d646b', 7)} />
          </div>
        </div>
      );

    case 'uc-08':
      return (
        <div style={{ ...panel, alignItems: 'flex-end', justifyContent: 'flex-start', gap: 14, paddingLeft: 24 }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
            <div style={{ width: 52, height: 72, borderRadius: 8, background: 'var(--surface)', border: '1px solid var(--border-decorative)' }} />
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <div style={{ width: 52, height: 36, borderRadius: 8, background: 'var(--text-primary)' }} />
              <span style={{ fontSize: 11, fontWeight: 500, whiteSpace: 'nowrap' }}>— Silent leak</span>
            </div>
            <div style={{ width: 52, height: 72, borderRadius: 8, background: 'var(--surface)', border: '1px solid var(--border-decorative)' }} />
          </div>
          <span style={{ position: 'absolute', left: 24, bottom: 6, fontSize: 10, color: 'var(--text-muted)', borderTop: '1px solid #c7cdd2', paddingTop: 4, width: 150 }}>Expected</span>
        </div>
      );

    case 'uc-09':
      return (
        <div style={panel}>
          <div style={{ width: '100%', background: 'var(--surface)', borderRadius: 10, border: '1px solid var(--border-decorative)', padding: '20px 18px', display: 'flex', flexDirection: 'column', gap: 18 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11 }}>
              <span style={{ color: 'var(--text-muted)' }}>09:14 · Rewind</span>
              <span style={{ fontWeight: 500 }}>11:42 · Replay</span>
            </div>
            <div style={{ position: 'relative', height: 18, display: 'flex', alignItems: 'center' }}>
              <div style={{ width: '58%', height: 3, background: 'var(--text-primary)' }} />
              <div style={{ width: '42%', height: 3, background: 'var(--border-decorative)' }} />
              {[14, 34, 78].map((l) => (
                <span key={l} style={{ position: 'absolute', left: `${l}%`, top: -4, width: 1.5, height: 10, background: l < 58 ? '#111315' : '#c7cdd2' }} />
              ))}
              <span style={{ position: 'absolute', left: 'calc(58% - 8px)', width: 16, height: 16, borderRadius: '50%', background: 'var(--text-primary)' }} />
            </div>
          </div>
        </div>
      );

    case 'uc-10':
      return (
        <div style={panel}>
          <div style={{ width: '82%', background: 'var(--surface)', borderRadius: 10, border: '1px solid var(--border-decorative)', padding: 16, display: 'flex', flexDirection: 'column', gap: 12 }}>
            <span style={{ fontSize: 11, fontWeight: 500, paddingBottom: 8, borderBottom: '1px solid var(--border-decorative)' }}>Audit log · Verified</span>
            {[88, 72, 80].map((w, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <span style={{ width: 10, height: 10, borderRadius: 3, background: 'var(--text-primary)', flexShrink: 0 }} />
                <div style={bar(`${w}%`, '#d6dadd', 6)} />
              </div>
            ))}
            <span style={{ fontSize: 10, color: 'var(--text-muted)' }}>Export · Ready</span>
          </div>
        </div>
      );

    case 'uc-11':
    default:
      return (
        <div style={{ ...panel, justifyContent: 'space-between', gap: 6 }}>
          <div style={{ width: 78, height: 96, borderRadius: 10, background: 'var(--surface)', border: '1px solid var(--text-primary)', padding: 10, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
            <span style={{ fontSize: 10, color: 'var(--text-muted)' }}>Node A</span>
            <div style={bar('100%', '#d6dadd', 6)} />
            <span />
          </div>
          <span style={{ color: 'var(--text-muted)', fontSize: 14 }}>→</span>
          <div style={{ width: 78, height: 96, borderRadius: 10, background: 'var(--surface)', border: '1.5px solid var(--text-primary)', padding: 10, display: 'flex', alignItems: 'center' }}>
            <div style={bar('100%', '#111315', 7)} />
          </div>
          <span style={{ width: 14, height: 1.5, background: 'var(--text-primary)' }} />
          <div style={{ width: 78, height: 96, borderRadius: 10, background: 'var(--surface)', border: '1px solid var(--border-decorative)', padding: 10, display: 'flex', alignItems: 'center' }}>
            <div style={bar('100%', '#d6dadd', 6)} />
          </div>
        </div>
      );
  }
};
