import React, { useEffect, useState } from 'react';
import {
  AYNE_LINES,
  FAQ_ITEMS,
  PLATFORM_LAYERS,
  PlatformLayer,
  TWIN_STEPS,
  USE_CASE_SLIDES,
} from '../data/ayneData';
import { EyeIcon, GearIcon, LayersIcon, SparkIcon } from '../components/Icons';
import { MirrorIcon } from '../components/MirrorIcons';
import { LineIconBox } from '../components/LineIcons';
import { LayerStackDiagram, TwinStepVisual, UseCaseDiagram } from '../components/SlideVisuals';
import { useScrollSteps } from '../hooks/useScrollSteps';

interface HomePageProps {
  onNavigate: (page: 'site' | 'fleet', hash?: string) => void;
  onOpenContact: () => void;
}

const LAYER_ICONS: Record<PlatformLayer['id'], React.ReactNode> = {
  L4: <LayersIcon size={18} />,
  L3: <SparkIcon size={18} />,
  L2: <EyeIcon size={18} />,
  L1: <GearIcon size={18} />,
};

const MIRROR_ROWS = [
  { kind: 'vehicle' as const, label: 'A vehicle', k: 'Location', v: 'Live' },
  { kind: 'machine' as const, label: 'A machine', k: 'Condition', v: 'Normal' },
  { kind: 'place' as const, label: 'A place', k: 'Status', v: 'Online' },
];

const LEFT_PANEL_PATH =
  'M0 41.478C0 20.5065 19.8352 5.20369 40.1203 10.5254L624.12 163.735C638.19 167.426 648 180.142 648 194.688V568C648 585.673 633.673 600 616 600H32C14.3269 600 0 585.673 0 568V41.478Z';
const RIGHT_PANEL_PATH =
  'M648 41.478C648 20.5065 628.165 5.20369 607.88 10.5254L23.88 163.735C9.81 167.426 0 180.142 0 194.688V568C0 585.673 14.327 600 32 600H616C633.673 600 648 585.673 648 568V41.478Z';

/* ───────── Hero mirror stage ───────── */
const MirrorStage: React.FC = () => (
  <div className="mirror" role="img" aria-label="A real vehicle, machine and place mirrored by their digital twins">
    <div className="mirror-panel mirror-real">
      <svg className="mirror-bg" viewBox="0 0 648 600" preserveAspectRatio="none" aria-hidden="true">
        <path d={LEFT_PANEL_PATH} fill="#FFFFFF" />
      </svg>
      <span className="mirror-caption">The real thing</span>
      <div className="mirror-rows">
        {MIRROR_ROWS.map((r) => (
          <div key={r.kind} className="mirror-row">
            <span className="mirror-icon">
              <MirrorIcon kind={r.kind} />
            </span>
            <span className="mirror-label">{r.label}</span>
            <span className="mirror-line" />
          </div>
        ))}
      </div>
    </div>
    <div className="mirror-panel mirror-twin">
      <svg className="mirror-bg" viewBox="0 0 648 600" preserveAspectRatio="none" aria-hidden="true">
        <path d={RIGHT_PANEL_PATH} fill="#111315" />
      </svg>
      <span className="mirror-caption">Its digital twin · Illustrative</span>
      <div className="mirror-rows">
        {MIRROR_ROWS.map((r) => (
          <div key={r.kind} className="mirror-row">
            <span className="mirror-line" />
            <span className="mirror-tag">
              <span className="mirror-tag-k">{r.k}</span>
              <span className="mirror-tag-v">{r.v}</span>
            </span>
            <span className="mirror-icon">
              <MirrorIcon kind={r.kind} />
            </span>
          </div>
        ))}
      </div>
    </div>
  </div>
);

/* ───────── What is a digital twin (pinned, 3 steps) ───────── */
const TwinSection: React.FC = () => {
  const s = useScrollSteps(TWIN_STEPS.length, 60);
  const cur = TWIN_STEPS[s.step];
  const reverse = cur.id === 'explains';

  return (
    <section id="what-is-a-twin" className="section">
      <div ref={s.outerRef} style={s.outerStyle}>
        <div style={s.stageStyle}>
          <div ref={s.contentRef} className="container pin-content">
            <div className="section-head">
              <p className="t-eyebrow eyebrow">What is a digital twin</p>
              <h2 className="t-section" style={{ maxWidth: 480 }}>
                A live copy of something real.
              </h2>
            </div>

            <div className={`step-card${reverse ? ' reverse' : ''}`}>
              <div className="step-visual fade-step" key={`v-${cur.id}`}>
                <TwinStepVisual stepId={cur.id} />
              </div>
              <div className="step-text fade-step" key={`t-${cur.id}`}>
                <span className="t-label" style={{ color: 'var(--text-muted)' }}>
                  {cur.index} · Scroll to step
                </span>
                <h3 className="t-title">{cur.title}</h3>
                <p className="t-body" style={{ color: 'var(--text-muted)', maxWidth: 440 }}>
                  {cur.description}
                </p>
                <div className="step-tabs">
                  {TWIN_STEPS.map((t, i) => (
                    <button
                      key={t.id}
                      type="button"
                      className={`step-tab${i === s.step ? ' active' : ''}`}
                      onClick={() => s.goTo(i)}
                    >
                      {t.shortTitle}
                    </button>
                  ))}
                </div>
                <div className="dots">
                  {TWIN_STEPS.map((t, i) => (
                    <button
                      key={t.id}
                      type="button"
                      aria-label={t.title}
                      className={`dot${i === s.step ? ' active' : ''}`}
                      onClick={() => s.goTo(i)}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

/* ───────── What Ayne is (pinned, 4 layers) ───────── */
const LayersSection: React.FC = () => {
  const s = useScrollSteps(PLATFORM_LAYERS.length, 50);
  const active = PLATFORM_LAYERS[s.step].id;

  return (
    <section id="what-ayne-is" className="section">
      <div ref={s.outerRef} style={s.outerStyle}>
        <div style={s.stageStyle}>
          <div ref={s.contentRef} className="container pin-content">
            <div className="section-head" style={{ marginBottom: 16 }}>
              <p className="t-eyebrow eyebrow">What Ayne is</p>
              <h2 className="t-section" style={{ maxWidth: 560 }}>
                One platform. Four layers. Every tip has proof.
              </h2>
            </div>

            <div className="layers-grid">
              <div className="layer-diagram-wrap">
                <LayerStackDiagram activeLayer={active} />
              </div>
              <div>
                {PLATFORM_LAYERS.map((layer, i) => (
                  <button
                    key={layer.id}
                    type="button"
                    className={`layer-row${i === s.step ? ' active' : ''}`}
                    onClick={() => s.goTo(i)}
                    style={i === PLATFORM_LAYERS.length - 1 ? { borderBottom: '1px solid var(--border-decorative)' } : undefined}
                  >
                    <span style={{ color: 'var(--text-primary)', marginTop: 4 }}>{LAYER_ICONS[layer.id]}</span>
                    <span style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
                      <span className="t-section-title">{layer.label}</span>
                      <span className="t-eyebrow" style={{ color: 'var(--text-muted)', fontWeight: 400 }}>
                        {layer.description}
                      </span>
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

/* ───────── Use cases (pinned, 11 steps) ───────── */
const UseCasesSection: React.FC = () => {
  const s = useScrollSteps(USE_CASE_SLIDES.length, 40);
  const cur = USE_CASE_SLIDES[s.step];

  return (
    <section id="use-cases" className="section">
      <div ref={s.outerRef} style={s.outerStyle}>
        <div style={s.stageStyle}>
          <div ref={s.contentRef} className="container pin-content">
            <div className="section-head">
              <p className="t-eyebrow eyebrow">Use cases</p>
              <h2 className="t-section">What a twin tells you.</h2>
            </div>

            <div className="step-card" style={{ minHeight: 304 }}>
              <div className="step-visual fade-step" key={`v-${cur.id}`}>
                <UseCaseDiagram id={cur.id} />
              </div>
              <div className="step-text fade-step" key={`t-${cur.id}`}>
                <span className="t-label" style={{ color: 'var(--text-muted)' }}>
                  {cur.index} · Scroll to step
                </span>
                <h3 className="t-title">{cur.title}</h3>
                <p className="t-body" style={{ color: 'var(--text-muted)', maxWidth: 440 }}>
                  {cur.description}
                </p>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 16, marginTop: 8, flexWrap: 'wrap' }}>
                  <div className="dots">
                    {USE_CASE_SLIDES.map((u, i) => (
                      <button
                        key={u.id}
                        type="button"
                        aria-label={u.title}
                        className={`dot${i === s.step ? ' active' : ''}`}
                        onClick={() => s.goTo(i)}
                      />
                    ))}
                  </div>
                  {!s.pinned && (
                    <div style={{ display: 'flex', gap: 8 }}>
                      <button type="button" className="btn btn-secondary btn-sm" aria-label="Previous" onClick={() => s.goTo((s.step - 1 + USE_CASE_SLIDES.length) % USE_CASE_SLIDES.length)}>
                        ←
                      </button>
                      <button type="button" className="btn btn-secondary btn-sm" aria-label="Next" onClick={() => s.goTo((s.step + 1) % USE_CASE_SLIDES.length)}>
                        →
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

/* ───────── What Ayne can mirror (pinned through 11 lines) ───────── */
const MAIN_LINES = AYNE_LINES.slice(0, 11);
const EXTRA_LINES = AYNE_LINES.slice(11);

const LinesSection: React.FC<{ onNavigate: HomePageProps['onNavigate'] }> = ({ onNavigate }) => {
  const s = useScrollSteps(MAIN_LINES.length, 40);
  const [override, setOverride] = useState<number | null>(null);
  useEffect(() => setOverride(null), [s.step]);
  const idx = override ?? s.step;
  const line = AYNE_LINES[idx];

  return (
    <section id="lines" style={{ paddingBottom: 24 }}>
      <div ref={s.outerRef} style={s.outerStyle}>
        <div style={s.stageStyle}>
          <div ref={s.contentRef} className="lines-wrap pin-content">
            <div className="lines-box">
              <h2 className="t-section" style={{ marginBottom: 12 }}>What Ayne can mirror.</h2>
              <p className="t-eyebrow" style={{ color: 'var(--dark-text-muted)', fontWeight: 400, marginBottom: 32 }}>
                Each line is a twin built for one sector, on the same platform.
              </p>

              <div className="line-card">
                <div className="line-copy fade-step" key={`c-${line.id}`}>
                  <LineIconBox id={line.id} color={line.dotColor} size={36} />
                  <h3 className="t-title" style={{ color: 'var(--dark-text-primary)' }}>{line.name}</h3>
                  <p className="t-body" style={{ color: 'var(--dark-text-muted)', maxWidth: 420 }}>{line.description}</p>
                  <span className="t-label" style={{ color: 'var(--dark-text-muted)' }}>{line.status}</span>
                  {line.isPrimary && (
                    <button type="button" className="btn btn-fleet" style={{ marginTop: 6 }} onClick={() => onNavigate('fleet')}>
                      Explore Ayne Fleet
                    </button>
                  )}
                </div>
                <div className="line-media fade-step" key={`m-${line.id}`}>
                  <img src={line.image} alt={`${line.name}: the real thing and its digital twin`} />
                </div>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 14, marginTop: 24 }}>
                <div className="dots">
                  {MAIN_LINES.map((l, i) => (
                    <button key={l.id} type="button" aria-label={l.name} className={`dot dark${i === idx ? ' active' : ''}`} onClick={() => s.goTo(i)} />
                  ))}
                </div>
                <span className="t-label" style={{ color: 'var(--dark-text-muted)' }}>Scroll to explore all 11 lines</span>
                <div className="line-pills">
                  {MAIN_LINES.map((l, i) => (
                    <button key={l.id} type="button" className={`line-pill${i === idx ? ' active' : ''}`} onClick={() => s.goTo(i)}>
                      <span style={{ width: 6, height: 6, borderRadius: '50%', background: l.dotColor }} />
                      {l.pillLabel}
                    </button>
                  ))}
                </div>
                <p className="t-label" style={{ color: 'var(--dark-text-muted)', textAlign: 'center', fontWeight: 400 }}>
                  Also exploring:{' '}
                  {EXTRA_LINES.map((l, i) => {
                    const real = 11 + i;
                    return (
                      <React.Fragment key={l.id}>
                        <button
                          type="button"
                          onClick={() => setOverride(real)}
                          style={{
                            background: 'none',
                            border: 'none',
                            padding: 0,
                            cursor: 'pointer',
                            fontSize: 12,
                            color: idx === real ? 'var(--dark-text-primary)' : 'var(--dark-text-muted)',
                            textDecoration: idx === real ? 'underline' : 'none',
                          }}
                        >
                          {l.name}
                        </button>
                        {i < EXTRA_LINES.length - 1 ? ', ' : '.'}
                      </React.Fragment>
                    );
                  })}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export const HomePage: React.FC<HomePageProps> = ({ onNavigate, onOpenContact }) => (
  <main>
    <section className="container hero">
      <p className="t-eyebrow" style={{ color: 'var(--text-muted)', marginBottom: 16 }}>
        IoT and digital twins
      </p>
      <div className="hero-grid">
        <h1 className="t-hero">We mirror the physical world into data you can trust.</h1>
        <div className="hero-side">
          <p className="t-body" style={{ color: 'var(--text-muted)' }}>
            Ayne builds live digital twins of real things: vehicles, kitchens, buildings, farms. One platform behind
            every one of them.
          </p>
          <div className="hero-ctas">
            <a href="#lines" className="btn btn-primary">See our lines</a>
            <button type="button" onClick={onOpenContact} className="btn btn-secondary">Talk to us</button>
          </div>
        </div>
      </div>
      <MirrorStage />
    </section>

    <TwinSection />
    <LayersSection />
    <UseCasesSection />
    <LinesSection onNavigate={onNavigate} />

    <section id="faq" className="container section">
      <div className="faq-grid">
        <div>
          <p className="t-eyebrow eyebrow">FAQ</p>
          <h2 className="t-section">Questions.</h2>
        </div>
        <div>
          {FAQ_ITEMS.map((item, i) => (
            <div
              key={item.q}
              style={{
                borderTop: i === 0 ? 'none' : '1px solid var(--border-decorative)',
                padding: i === 0 ? '0 0 24px' : '24px 0',
                display: 'flex',
                flexDirection: 'column',
                gap: 8,
              }}
            >
              <h3 className="t-section-title">{item.q}</h3>
              <p className="t-eyebrow" style={{ color: 'var(--text-muted)', fontWeight: 400 }}>{item.a}</p>
            </div>
          ))}
        </div>
      </div>
    </section>

    <section id="contact" className="container" style={{ paddingBottom: 48 }}>
      <div className="contact-card">
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          <h2 className="t-page-title">Have something worth mirroring?</h2>
          <p className="t-body" style={{ color: 'var(--text-muted)', maxWidth: 460 }}>
            Tell us what you run. A 20-minute conversation is enough to see if we can help.
          </p>
        </div>
        <button type="button" onClick={onOpenContact} className="btn btn-primary">Talk to us</button>
      </div>
    </section>
  </main>
);
