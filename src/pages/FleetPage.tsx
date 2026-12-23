import React, { useState } from 'react';
import { FLEET_CARS, FleetCar } from '../data/ayneData';
import {
  AlertTriangleIcon,
  BatteryIcon,
  DocumentIcon,
  GaugeIcon,
  PinIcon,
  PulseIcon,
  WrenchIcon,
} from '../components/Icons';

interface FleetPageProps {
  onNavigate: (page: 'site' | 'fleet', hash?: string) => void;
}

const STATUS_STYLES: Record<
  FleetCar['status'],
  { color: string; border: string; bg: string; icon: string }
> = {
  Healthy: {
    color: 'var(--status-success)',
    border: '#b8dfc6',
    bg: '#f2fbf5',
    icon: '✓',
  },
  'Service due': {
    color: 'var(--status-warning)',
    border: '#ecd3a4',
    bg: '#fffaf0',
    icon: '⚠',
  },
  'Fault code': {
    color: 'var(--status-danger)',
    border: '#f0b9b4',
    bg: '#fff5f4',
    icon: '⚠',
  },
};

const MONITORING_ITEMS = [
  {
    icon: <PinIcon size={18} color="#9A6B00" />,
    title: 'Location',
    desc: 'Where each car is, and where it has been.',
  },
  {
    icon: <GaugeIcon size={18} color="#9A6B00" />,
    title: 'Mileage and speed',
    desc: 'Distance per rental, and speed when it matters.',
  },
  {
    icon: <BatteryIcon size={18} color="#9A6B00" />,
    title: 'Battery and fuel',
    desc: 'Spot a weak battery before a customer does.',
  },
  {
    icon: <AlertTriangleIcon size={18} color="#9A6B00" />,
    title: 'Fault codes',
    desc: 'See what the car is reporting, as soon as it reports it.',
  },
  {
    icon: <WrenchIcon size={18} color="#9A6B00" />,
    title: 'Service',
    desc: 'Reminders by mileage and date, for every car.',
  },
  {
    icon: <PulseIcon size={18} color="#9A6B00" />,
    title: 'Driving events',
    desc: 'Harsh braking and acceleration, recorded per rental.',
  },
];

export const FleetPage: React.FC<FleetPageProps> = () => {
  const [selectedCarId, setSelectedCarId] = useState<string>('MCT-042');
  const [activeNav, setActiveNav] = useState<string>('Cars');
  const [company, setCompany] = useState('');
  const [fleetSize, setFleetSize] = useState('');
  const [contact, setContact] = useState('');
  const [pilotSent, setPilotSent] = useState(false);

  const selectedCar = FLEET_CARS.find((c) => c.id === selectedCarId) ?? FLEET_CARS[0];

  const handlePilotSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!contact.trim()) return;
    setPilotSent(true);
  };

  return (
    <main>
      {/* Hero */}
      <section className="container" style={{ paddingTop: 56, paddingBottom: 120 }}>
        <p className="t-eyebrow" style={{ color: 'var(--fleet-eyebrow)', marginBottom: 16 }}>
          For car-rental fleets
        </p>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'minmax(0, 1.55fr) minmax(0, 1fr)',
            gap: 48,
            alignItems: 'end',
          }}
          className="hero-grid"
        >
          <h1 className="t-hero" style={{ color: 'var(--text-primary)' }}>
            Every car in your fleet, mirrored live.
          </h1>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 24, paddingBottom: 6 }}>
            <p className="t-body" style={{ color: 'var(--text-muted)' }}>
              A connected device gives each car a digital twin: location, mileage, battery, fault
              codes and service status in one place.
            </p>
            <div style={{ display: 'flex', gap: 16, alignItems: 'center', flexWrap: 'wrap' }}>
              <a href="#pilots" className="btn btn-fleet">
                Book a conversation
              </a>
              <a href="#monitoring" className="btn btn-ghost">
                See monitoring →
              </a>
            </div>
          </div>
        </div>

        {/* Fleet Mirror Stage — panels exported from Figma (Panel / physical, Panel / twin) */}
        <div className="fleet-stage">
          <div className="fleet-panel real">
            <img src="/assets/fleet-real.png" alt="The car" />
            <span className="fleet-caption">The car</span>
          </div>
          <div className="fleet-panel twin">
            <img src="/assets/fleet-twin.png" alt="Its digital twin" />
            {[
              { k: 'Location', v: 'Al Khuwair, Muscat', tag: { left: '5.7%', top: '51.7%' }, dot: { x: 24.6, y: 40.8 }, line: [40.8, 51.7] },
              { k: 'Fault codes', v: 'None · checked 09:42 UTC', tag: { left: '58%', top: '30%' }, dot: { x: 90.7, y: 51.5 }, line: [39.5, 51.5] },
              { k: 'Mileage', v: '84,210 km', tag: { left: '40.4%', top: '83.5%' }, dot: { x: 68.1, y: 71.2 }, line: [71.2, 83.5] },
            ].map((p) => (
              <React.Fragment key={p.k}>
                <span className="fleet-vline" style={{ left: `${p.dot.x}%`, top: `${p.line[0]}%`, height: `${p.line[1] - p.line[0]}%` }} />
                <span className="fleet-dot" style={{ left: `${p.dot.x}%`, top: `${p.dot.y}%` }} />
                <span className="fleet-tag" style={p.tag}>
                  <span className="fleet-tag-k">{p.k}</span>
                  <span className="fleet-tag-v">{p.v}</span>
                </span>
              </React.Fragment>
            ))}
            <span className="fleet-caption">Its twin · illustrative data</span>
          </div>
        </div>
      </section>

      {/* Problem / Comparison */}
      <section className="container" style={{ paddingBottom: 120 }}>
        <p className="t-eyebrow" style={{ color: 'var(--text-muted)', marginBottom: 12 }}>
          Not a fleet management system
        </p>
        <h2 className="t-section" style={{ maxWidth: 820, marginBottom: 48 }}>
          A digital twin for every car — not another tracking dashboard.
        </h2>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: 24,
          }}
          className="two-col-card"
        >
          {/* Traditional FMS */}
          <div
            style={{
              backgroundColor: 'var(--surface)',
              border: '1px solid var(--border-decorative)',
              borderRadius: 'var(--radius-l)',
              padding: 36,
              display: 'flex',
              flexDirection: 'column',
              gap: 24,
            }}
          >
            <h3 className="t-section-title">Traditional FMS &amp; trackers</h3>
            {[
              { k: 'Visibility', v: 'Shows dots on a map and basic logs' },
              { k: 'Handover', v: 'No provable handover-vs-return damage record' },
              { k: 'Faults', v: 'Alerts after a breakdown or fine already happened' },
              { k: 'Integration', v: 'Locks you into one tracker or rigid workflow' },
            ].map((row) => (
              <div key={row.k} style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
                <span className="t-label" style={{ color: 'var(--text-muted)' }}>
                  {row.k}
                </span>
                <span className="t-body" style={{ color: 'var(--text-primary)' }}>
                  {row.v}
                </span>
              </div>
            ))}
          </div>

          {/* Ayne Fleet */}
          <div
            style={{
              backgroundColor: 'var(--dark-bg)',
              color: 'var(--dark-text-primary)',
              borderRadius: 'var(--radius-l)',
              padding: 36,
              display: 'flex',
              flexDirection: 'column',
              gap: 24,
            }}
          >
            <h3 className="t-section-title" style={{ color: 'var(--fleet-yellow)' }}>
              Ayne Fleet · Digital Twin
            </h3>
            {[
              {
                k: 'Visibility',
                v: 'Mirrors each car across 4 layers: raw, calculated, predicted, explained',
              },
              {
                k: 'Handover',
                v: 'Pairs driving telemetry with timestamped photo & mileage proof',
              },
              {
                k: 'Faults',
                v: 'Spots developing faults early and explains what to do next',
              },
              {
                k: 'Integration',
                v: 'Works on top of your existing trackers and feeds your ERP via API',
              },
            ].map((row) => (
              <div key={row.k} style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
                <span className="t-label" style={{ color: 'var(--dark-text-muted)' }}>
                  {row.k}
                </span>
                <span className="t-body" style={{ color: 'var(--dark-text-primary)' }}>
                  {row.v}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Monitoring (6 items) */}
      <section id="monitoring" className="container" style={{ paddingBottom: 120 }}>
        <p className="t-eyebrow" style={{ color: 'var(--text-muted)', marginBottom: 12 }}>
          Monitoring
        </p>
        <h2 className="t-section" style={{ marginBottom: 56 }}>
          What the twin tells you about each car.
        </h2>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            columnGap: 64,
          }}
          className="two-col-card"
        >
          {MONITORING_ITEMS.map((item) => (
            <div
              key={item.title}
              style={{
                display: 'flex',
                alignItems: 'flex-start',
                gap: 16,
                padding: '24px 0',
                borderBottom: '1px solid var(--border-decorative)',
              }}
            >
              <span style={{ marginTop: 4 }}>{item.icon}</span>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
                <h3 className="t-section-title">{item.title}</h3>
                <p className="t-eyebrow" style={{ color: 'var(--text-muted)', fontWeight: 400 }}>
                  {item.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Admin panel */}
      <section id="admin-panel" className="container" style={{ paddingBottom: 120 }}>
        <p className="t-eyebrow" style={{ color: 'var(--text-muted)', marginBottom: 12 }}>
          Admin panel
        </p>
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-end',
            gap: 24,
            flexWrap: 'wrap',
            marginBottom: 40,
          }}
        >
          <h2 className="t-section">One screen for the whole fleet.</h2>
          <p className="t-eyebrow" style={{ color: 'var(--text-muted)', maxWidth: 340, fontWeight: 400 }}>
            See which cars need attention, then open any car to see its twin.
          </p>
        </div>

        {/* Interactive App Frame */}
        <div
          style={{
            backgroundColor: 'var(--surface)',
            border: '1px solid var(--border-decorative)',
            borderRadius: 'var(--radius-l)',
            overflow: 'hidden',
            display: 'grid',
            gridTemplateColumns: '210px 1fr',
            minHeight: 490,
          }}
          className="admin-frame"
        >
          {/* Sidebar */}
          <aside className="admin-side">
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8, flexShrink: 0 }}>
              <img src="/assets/ayne-logo-dark.svg" alt="Ayne" style={{ height: 18, width: 'auto' }} />
              <span style={{ fontSize: 12, fontWeight: 500, color: 'var(--fleet-yellow)' }}>Fleet</span>
            </span>

            <div className="admin-nav">
              {['Cars', 'Alerts', 'Service', 'Renters', 'Reports'].map((navItem) => {
                const active = activeNav === navItem;
                return (
                  <button
                    key={navItem}
                    type="button"
                    onClick={() => setActiveNav(navItem)}
                    style={{
                      textAlign: 'left',
                      padding: '10px 12px',
                      borderRadius: 8,
                      border: 'none',
                      cursor: 'pointer',
                      backgroundColor: active ? '#22272c' : 'transparent',
                      color: active ? 'var(--dark-text-primary)' : 'var(--dark-text-muted)',
                      fontSize: 13,
                      fontWeight: active ? 500 : 400,
                    }}
                  >
                    {navItem}
                  </button>
                );
              })}
            </div>
          </aside>

          {/* Main Dashboard Area */}
          <div style={{ padding: 28, display: 'flex', flexDirection: 'column', gap: 20 }}>
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
              }}
            >
              <h3 className="t-section-title">{activeNav}</h3>
              <span
                className="t-label"
                style={{
                  padding: '5px 12px',
                  borderRadius: 'var(--radius-full)',
                  border: '1px solid #ecd3a4',
                  backgroundColor: '#fffaf0',
                  color: 'var(--status-warning)',
                }}
              >
                ⚠ 2 need attention
              </span>
            </div>

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: '1.35fr 0.9fr',
                gap: 24,
                alignItems: 'start',
              }}
              className="two-col-card"
            >
              {/* Table */}
              <div style={{ display: 'flex', flexDirection: 'column' }}>
                <div
                  className="admin-row"
                  style={{
                    padding: '8px 12px',
                    borderBottom: '1px solid var(--border-decorative)',
                    color: 'var(--text-muted)',
                    fontSize: 11,
                  }}
                >
                  <span>Car</span>
                  <span className="admin-loc">Location</span>
                  <span style={{ textAlign: 'right' }}>Status</span>
                </div>

                {FLEET_CARS.map((car) => {
                  const selected = car.id === selectedCar.id;
                  const badge = STATUS_STYLES[car.status];
                  return (
                    <button
                      key={car.id}
                      type="button"
                      onClick={() => setSelectedCarId(car.id)}
                      className="admin-row"
                      style={{
                        padding: '14px 12px',
                        border: 'none',
                        borderBottom: '1px solid var(--border-decorative)',
                        backgroundColor: selected ? '#f7f8f8' : 'transparent',
                        cursor: 'pointer',
                        textAlign: 'left',
                      }}
                    >
                      <div>
                        <div style={{ fontSize: 13, fontWeight: 500, color: 'var(--text-primary)' }}>
                          {car.id}
                        </div>
                        <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>
                          {car.category}
                        </div>
                      </div>
                      <span className="admin-loc" style={{ fontSize: 12, color: 'var(--text-muted)' }}>
                        {car.location}
                      </span>
                      <div style={{ textAlign: 'right' }}>
                        <span
                          style={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: 4,
                            padding: '4px 10px',
                            borderRadius: 'var(--radius-full)',
                            border: `1px solid ${badge.border}`,
                            backgroundColor: badge.bg,
                            color: badge.color,
                            fontSize: 11,
                            fontWeight: 500,
                          }}
                        >
                          {badge.icon} {car.status}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Right Detail Card */}
              <div
                style={{
                  backgroundColor: 'var(--bg)',
                  borderRadius: 16,
                  padding: 20,
                  border: '1px solid var(--border-decorative)',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 16,
                }}
              >
                <div className="t-section-title" style={{ fontSize: 16 }}>
                  {selectedCar.id} · Twin
                </div>
                <img
                  src="/assets/admin-car.png"
                  alt={selectedCar.id}
                  style={{
                    width: '100%',
                    height: 116,
                    objectFit: 'cover',
                    borderRadius: 12,
                  }}
                />
                <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                  {[
                    { k: 'Mileage', v: selectedCar.mileage },
                    { k: 'Battery', v: selectedCar.battery },
                    { k: 'Fault codes', v: selectedCar.faultCodes },
                    { k: 'Next service', v: selectedCar.nextService },
                  ].map((spec) => (
                    <div
                      key={spec.k}
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        fontSize: 12,
                        paddingBottom: 8,
                        borderBottom: '1px solid var(--border-decorative)',
                      }}
                    >
                      <span style={{ color: 'var(--text-muted)' }}>{spec.k}</span>
                      <span style={{ fontWeight: 500, color: 'var(--text-primary)' }}>
                        {spec.v}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        <p className="t-label" style={{ color: 'var(--text-muted)', marginTop: 16 }}>
          All product screens on this page use illustrative data.
        </p>
      </section>

      {/* Report and tracker */}
      <section id="reports" className="container" style={{ paddingBottom: 48 }}>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: 32,
          }}
          className="two-col-card"
        >
          {/* Left: Monthly report */}
          <div
            style={{
              backgroundColor: 'var(--surface)',
              border: '1px solid var(--border-decorative)',
              borderRadius: 'var(--radius-l)',
              padding: 36,
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              gap: 28,
            }}
          >
            <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              <DocumentIcon size={20} color="#9A6B00" />
              <h3 className="t-title">A monthly report for each car and the whole fleet.</h3>
              <p className="t-eyebrow" style={{ color: 'var(--text-muted)', fontWeight: 400 }}>
                See mileage, faults and service in one summary, without collecting it by hand.
              </p>
            </div>

            <div
              style={{
                backgroundColor: 'var(--bg)',
                borderRadius: 14,
                padding: 20,
                display: 'flex',
                flexDirection: 'column',
                gap: 12,
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13 }}>
                <span style={{ fontWeight: 500 }}>MCT-042</span>
                <span style={{ color: 'var(--text-muted)' }}>October 2026</span>
              </div>
              {[
                ['Rentals', '14'],
                ['Fault codes', '1'],
                ['Distance driven', '3,120 km'],
                ['Next service', '15 Nov'],
              ].map(([k, v]) => (
                <div
                  key={k}
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    fontSize: 12,
                    paddingTop: 8,
                    borderTop: '1px solid var(--border-decorative)',
                  }}
                >
                  <span style={{ color: 'var(--text-muted)' }}>{k}</span>
                  <span style={{ fontWeight: 500 }}>{v}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Tracker compatibility */}
          <div
            style={{
              backgroundColor: 'var(--dark-bg)',
              color: 'var(--dark-text-primary)',
              borderRadius: 'var(--radius-l)',
              padding: 36,
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              gap: 32,
            }}
          >
            <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              <PinIcon size={20} color="#F5B800" />
              <h3 className="t-title">Works with the tracker you already have.</h3>
              <p className="t-eyebrow" style={{ color: 'var(--dark-text-muted)', fontWeight: 400 }}>
                Ayne Fleet connects to your current trackers. If you don&apos;t have one, we can
                supply an approved off-the-shelf model at cost.
              </p>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              {[
                ['Have a tracker?', 'Keep it and connect it.'],
                ['No tracker?', 'Add one at cost.'],
              ].map(([k, v]) => (
                <div
                  key={k}
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    fontSize: 13,
                    paddingTop: 14,
                    borderTop: '1px solid var(--dark-border-decorative)',
                  }}
                >
                  <span style={{ color: 'var(--dark-text-muted)' }}>{k}</span>
                  <span style={{ fontWeight: 500 }}>{v}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Coming soon */}
      <section className="container" style={{ paddingBottom: 120 }}>
        <div
          style={{
            backgroundColor: 'var(--surface)',
            border: '1px solid var(--border-decorative)',
            borderRadius: 'var(--radius-l)',
            padding: '44px 48px 0',
            display: 'grid',
            gridTemplateColumns: '1.2fr 0.8fr',
            gap: 48,
            alignItems: 'center',
            overflow: 'hidden',
          }}
          className="two-col-card"
        >
          <div style={{ paddingBottom: 44, display: 'flex', flexDirection: 'column', gap: 14, alignItems: 'flex-start' }}>
            <span
              className="t-label"
              style={{
                padding: '4px 12px',
                borderRadius: 'var(--radius-full)',
                border: '1px solid var(--border-decorative)',
                color: 'var(--text-muted)',
              }}
            >
              Coming soon
            </span>
            <h3 className="t-title">Damage checks from a phone.</h3>
            <p className="t-body" style={{ color: 'var(--text-muted)', maxWidth: 460 }}>
              Staff will scan the car at pickup and return. The app will flag new damage, and a
              person confirms it before any charge.
            </p>
          </div>

          <div style={{ display: 'flex', justifyContent: 'center', alignSelf: 'end' }}>
            <img src="/assets/phone.png" alt="Return check app scanning MCT-042" style={{ width: 260, maxWidth: '80%', height: 'auto', display: 'block' }} />
          </div>
        </div>
      </section>

      {/* Pilot section */}
      <section id="pilots" className="container" style={{ paddingBottom: 24 }}>
        <div
          style={{
            backgroundColor: 'var(--fleet-yellow)',
            borderRadius: 24,
            padding: 56,
            display: 'grid',
            gridTemplateColumns: '1.15fr 0.85fr',
            gap: 48,
            alignItems: 'center',
          }}
          className="two-col-card"
        >
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            <h2 className="t-section" style={{ color: 'var(--text-primary)' }}>
              Paid pilots in Muscat.
            </h2>
            <p className="t-body" style={{ color: 'var(--text-primary)', maxWidth: 460 }}>
              We&apos;re starting with a small group of owner-run fleets with 20 to 200 cars.
              Pricing is shared in the first conversation.
            </p>
          </div>

          <div
            style={{
              backgroundColor: 'var(--surface)',
              borderRadius: 'var(--radius-l)',
              padding: 28,
            }}
          >
            {pilotSent ? (
              <div style={{ padding: '24px 0', display: 'flex', flexDirection: 'column', gap: 12 }}>
                <h3 className="t-section-title" style={{ color: 'var(--status-success)' }}>
                  Conversation requested
                </h3>
                <p className="t-eyebrow" style={{ color: 'var(--text-muted)', fontWeight: 400 }}>
                  Thanks — we will reach out to {contact} shortly.
                </p>
                <button
                  type="button"
                  onClick={() => setPilotSent(false)}
                  className="btn btn-secondary btn-sm"
                  style={{ alignSelf: 'flex-start', marginTop: 8 }}
                >
                  Send another
                </button>
              </div>
            ) : (
              <form
                onSubmit={handlePilotSubmit}
                style={{ display: 'flex', flexDirection: 'column', gap: 14 }}
              >
                <label style={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
                  <span className="t-label" style={{ color: 'var(--text-muted)' }}>
                    Company
                  </span>
                  <input
                    type="text"
                    placeholder="Your rental company"
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    style={{
                      height: 44,
                      padding: '0 14px',
                      borderRadius: 'var(--radius-s)',
                      border: '1px solid var(--border-decorative)',
                      fontSize: 14,
                    }}
                  />
                </label>

                <label style={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
                  <span className="t-label" style={{ color: 'var(--text-muted)' }}>
                    Fleet size
                  </span>
                  <input
                    type="text"
                    placeholder="Number of cars"
                    value={fleetSize}
                    onChange={(e) => setFleetSize(e.target.value)}
                    style={{
                      height: 44,
                      padding: '0 14px',
                      borderRadius: 'var(--radius-s)',
                      border: '1px solid var(--border-decorative)',
                      fontSize: 14,
                    }}
                  />
                </label>

                <label style={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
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
                    }}
                  />
                </label>

                <button type="submit" className="btn btn-fleet" style={{ width: '100%', marginTop: 4 }}>
                  Book a 20-minute conversation
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </main>
  );
};
