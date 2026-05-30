import { Button } from '@fluentui/react-components'
import { ContextContent } from './Context.jsx'
import { PrivacyContent }   from './Privacy.jsx'
import { SettingsContent } from './Settings.jsx'

const blue   = '#0067c0'
const purple = '#6C5CF5'

/* ─── App icons ───────────────────────────────────────────────── */
function AppIcon({ kind }) {
  const s = 28
  if (kind === 'figma') return (
    <svg viewBox="0 0 28 28" width={s} height={s} style={{ flexShrink: 0 }}>
      <rect x="1" y="1" width="26" height="26" rx="7" fill="#111" />
      <circle cx="11" cy="8"  r="4" fill="#F24E1E" />
      <circle cx="17" cy="8"  r="4" fill="#A259FF" />
      <circle cx="11" cy="14" r="4" fill="#1ABCFE" />
      <circle cx="17" cy="14" r="4" fill="#0ACF83" />
      <circle cx="11" cy="20" r="4" fill="#FF7262" />
    </svg>
  )
  if (kind === 'ps') return (
    <svg viewBox="0 0 28 28" width={s} height={s} style={{ flexShrink: 0 }}>
      <rect x="1" y="1" width="26" height="26" rx="7" fill="#091e42" />
      <text x="6.5" y="19.5" fontSize="12" fontWeight="700" fill="#31a8ff" fontFamily="Segoe UI,Arial,sans-serif">Ps</text>
    </svg>
  )
  if (kind === 'ae') return (
    <svg viewBox="0 0 28 28" width={s} height={s} style={{ flexShrink: 0 }}>
      <rect x="1" y="1" width="26" height="26" rx="7" fill="#2e2b80" />
      <text x="5.2" y="19.5" fontSize="12" fontWeight="700" fill="#d3ccff" fontFamily="Segoe UI,Arial,sans-serif">Ae</text>
    </svg>
  )
  if (kind === 'outlook') return (
    <svg viewBox="0 0 28 28" width={s} height={s} style={{ flexShrink: 0 }}>
      <rect x="1" y="1" width="26" height="26" rx="7" fill="#0a5bd3" />
      <rect x="11" y="5" width="13" height="18" rx="2" fill="#2b84ff" />
      <rect x="4"  y="8" width="11" height="12" rx="2" fill="#0f6fff" />
      <path d="M6.5 9.5l5.5 4.2 5.5-4.2" fill="none" stroke="#fff" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
  if (kind === 'chrome') return (
    <svg viewBox="0 0 28 28" width={s} height={s} style={{ flexShrink: 0 }}>
      <circle cx="14" cy="14" r="13" fill="#fff" />
      <path d="M14 14L6.5 1.7A13 13 0 0 1 26.3 10H14z"      fill="#ea4335" />
      <path d="M14 14h12.3A13 13 0 0 1 14 27z"              fill="#34a853" />
      <path d="M14 14L8.1 24.2A13 13 0 0 1 6.5 1.7z"        fill="#fbbc04" />
      <circle cx="14" cy="14" r="5.6" fill="#4285f4" stroke="#fff" strokeWidth="1.5" />
    </svg>
  )
  if (kind === 'powerpoint') return (
    <svg viewBox="0 0 28 28" width={s} height={s} style={{ flexShrink: 0 }}>
      <rect x="1" y="1" width="26" height="26" rx="7" fill="#C43E1C" />
      <text x="6.2" y="19.6" fontSize="13" fontWeight="700" fill="#fff" fontFamily="Segoe UI,Arial,sans-serif">P</text>
    </svg>
  )
  /* edge (default) */
  return (
    <svg viewBox="0 0 28 28" width={s} height={s} style={{ flexShrink: 0 }}>
      <circle cx="14" cy="14" r="13" fill="#eaf1ff" />
      <path d="M17.8 4.7A9 9 0 1 1 7 20.9l3-3.1a5 5 0 1 0 7.8-9.1z" fill="#0c8ce9" />
      <path d="M10.6 19.2l-3 3.1A9 9 0 0 1 7 7.1l3.1 3.1a5 5 0 0 0 .5 9z" fill="#34a853" />
    </svg>
  )
}

/* ─── Section label ───────────────────────────────────────────── */
function SectionLabel({ children, sparkle = false }) {
  return (
    <div style={{
      display: 'flex', alignItems: 'center', gap: 8,
      fontSize: 11, fontWeight: 600, textTransform: 'uppercase',
      letterSpacing: '0.5px', color: '#707070', marginBottom: 12,
    }}>
      {sparkle && <span style={{ color: purple, fontSize: 14, lineHeight: 1 }}>✦</span>}
      <span>{children}</span>
    </div>
  )
}

/* ─── Chip ────────────────────────────────────────────────────── */
function Chip({ children, icon }) {
  return (
    <div style={{
      display: 'flex', alignItems: 'center', height: 38, gap: 8,
      borderRadius: 10, border: '1px solid #e5e5e5',
      backgroundColor: 'white', padding: '0 12px',
      boxShadow: '0 1px 2px rgba(0,0,0,.06)', flexShrink: 0,
    }}>
      {icon && <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', width: 20, height: 20 }}>{icon}</div>}
      <span style={{ fontSize: 13, color: '#1f1f1f' }}>{children}</span>
    </div>
  )
}

/* ─── Nav item ────────────────────────────────────────────────── */
function NavItem({ label, icon, active, onClick }) {
  return (
    <div
      onClick={onClick}
      style={{
        display: 'flex', alignItems: 'center', height: 40, borderRadius: 6,
        paddingLeft: active ? 10 : 13, paddingRight: 13,
        fontSize: 14, color: active ? blue : '#1f1f1f',
        backgroundColor: active ? '#e8f4ff' : 'transparent',
        borderLeft: active ? `3px solid ${blue}` : '3px solid transparent',
        cursor: 'pointer', userSelect: 'none',
        transition: 'background-color 120ms',
      }}
      onMouseOver={e => { if (!active) e.currentTarget.style.backgroundColor = '#efefef' }}
      onMouseOut={e => { if (!active) e.currentTarget.style.backgroundColor = 'transparent' }}
    >
      <div style={{ width: 20, height: 20, display: 'flex', alignItems: 'center', justifyContent: 'center', marginRight: 14, color: active ? blue : '#707070', flexShrink: 0 }}>
        {icon}
      </div>
      <span style={{ fontWeight: active ? 600 : 400 }}>{label}</span>
    </div>
  )
}


/* ─── Placeholder for non-overview screens ────────────────────── */
function ComingSoon({ title }) {
  return (
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 12, color: '#8a8a8a' }}>
      <div style={{ fontSize: 40 }}>🚧</div>
      <div style={{ fontSize: 18, fontWeight: 600, color: '#1f1f1f' }}>{title}</div>
      <div style={{ fontSize: 14 }}>Coming soon</div>
    </div>
  )
}

/* ─── Overview content ────────────────────────────────────────── */
function OverviewContent() {
  return (
    <div style={{ padding: '28px 40px' }}>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: 40 }}>

        {/* ── Left column ── */}
        <div>
          <SectionLabel>NOW</SectionLabel>

          {/* Active context card */}
          <div style={{
            borderRadius: 10,
            border: `2px solid ${blue}`,
            background: 'linear-gradient(143deg, #e2edfd 21%, #ffffff 74%)',
            padding: '16px 20px',
            boxShadow: '0 4px 12px rgba(0,103,192,0.10)',
            marginBottom: 24,
          }}>
            <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between' }}>
              <div style={{ fontSize: 20, fontWeight: 600, color: '#1f1f1f' }}>Design Work</div>
              <div style={{ borderRadius: 20, backgroundColor: '#d9e8f9', padding: '4px 12px', fontSize: 12, fontWeight: 600, color: '#0a59a4' }}>
                ACTIVE
              </div>
            </div>
            <div style={{ marginTop: 8, fontSize: 13, color: '#707070' }}>Active for 2h 15min</div>

            <div style={{ marginTop: 28, display: 'flex', alignItems: 'center', gap: 14 }}>
              <AppIcon kind="figma" />
              <AppIcon kind="ps" />
              <AppIcon kind="ae" />
              <AppIcon kind="outlook" />
              <AppIcon kind="chrome" />
            </div>

            <div style={{ marginTop: 20, paddingTop: 14, borderTop: '1px solid #e8e8e8', fontSize: 13, color: '#707070' }}>
              3 files open · 8 browser tabs
            </div>
          </div>

          <SectionLabel>NEXT UP</SectionLabel>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
            {[
              { time: '4:30 PM',  title: 'Design Review',  ctx: 'Budget Review context', action: 'Prepare →', accent: blue },
              { time: 'Tomorrow', title: 'Budget Meeting', ctx: 'Budget Review context', action: 'Remind →',  accent: blue },
            ].map((card, i) => (
              <div key={i} style={{
                borderRadius: 8, border: '1px solid #e5e5e5',
                backgroundColor: 'white', padding: 15,
                boxShadow: '0 2px 2px rgba(0,0,0,.04)',
              }}>
                <div style={{ fontSize: 13, fontWeight: 600, color: i === 0 ? blue : '#707070' }}>{card.time}</div>
                <div style={{ marginTop: 10, fontSize: 15, fontWeight: 600, color: '#1f1f1f' }}>{card.title}</div>
                <div style={{ marginTop: 6, fontSize: 12, color: '#8a8a8a' }}>{card.ctx}</div>
                <div style={{ marginTop: 14, fontSize: 12, fontWeight: 600, color: blue, cursor: 'pointer' }}>{card.action}</div>
              </div>
            ))}
          </div>
        </div>


      </div>
    </div>
  )
}

/* ─── Main Dashboard component ────────────────────────────────── */
const NAV_ITEMS = [
  {
    key: 'overview', label: 'Overview',
    icon: <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.8"><rect x="3" y="3" width="7" height="7" rx="1.5" /><rect x="14" y="3" width="7" height="7" rx="1.5" /><rect x="3" y="14" width="7" height="7" rx="1.5" /><rect x="14" y="14" width="7" height="7" rx="1.5" /></svg>,
  },
  {
    key: 'contexts', label: 'Contexts',
    icon: <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.8"><rect x="3" y="4" width="18" height="4" rx="1.5" /><rect x="3" y="10" width="18" height="4" rx="1.5" /><rect x="3" y="16" width="18" height="4" rx="1.5" /></svg>,
  },
  {
    key: 'privacy', label: 'Privacy & Control',
    icon: <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M12 3l7 3v5c0 5-3 8.5-7 10-4-1.5-7-5-7-10V6z" /><path d="M9 12l2 2 4-4" /></svg>,
  },
  {
    key: 'settings', label: 'Settings',
    icon: <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="3" /><path d="M19.4 15a7.8 7.8 0 0 0 .1-2l2-1.6-2-3.5-2.5.6a8 8 0 0 0-1.7-1L15 4h-4l-.3 2.5a8 8 0 0 0-1.7 1L6.5 6.9l-2 3.5 2 1.6a7.8 7.8 0 0 0 .1 2l-2 1.6 2 3.5 2.5-.6a8 8 0 0 0 1.7 1L11 20h4l.3-2.5a8 8 0 0 0 1.7-1l2.5.6 2-3.5z" /></svg>,
  },
]

export default function Dashboard({ activeNav = 'overview', onNavChange }) {
  const currentNav = NAV_ITEMS.find(n => n.key === activeNav)

  return (
    <div style={{
      position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
      backgroundColor: '#f4f3f8',
      display: 'flex', flexDirection: 'column',
      fontFamily: "'Segoe UI Variable', 'Segoe UI', sans-serif",
      zIndex: 20, overflow: 'hidden',
    }}>

      {/* ── Body ── */}
      <div style={{ flex: 1, display: 'flex', overflow: 'hidden' }}>

        {/* Sidebar */}
        <aside style={{
          width: 240, flexShrink: 0,
          display: 'flex', flexDirection: 'column',
          borderRight: '1px solid #e6e6e6',
          backgroundColor: '#f5f5f5',
          padding: '22px 18px',
        }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
            {NAV_ITEMS.map(item => (
              <NavItem
                key={item.key}
                label={item.label}
                icon={item.icon}
                active={activeNav === item.key}
                onClick={() => onNavChange?.(item.key)}
              />
            ))}
          </div>
        </aside>

        {/* Main */}
        <main style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
          {/* Top bar */}
          <div style={{
            height: 80, flexShrink: 0,
            display: 'flex', alignItems: 'center', justifyContent: 'space-between',
            borderBottom: '1px solid #ebebeb', backgroundColor: 'white',
            padding: '0 40px',
          }}>
            <h1 style={{ fontSize: 24, fontWeight: 600, color: '#1f1f1f', margin: 0 }}>
              {currentNav?.label ?? 'Overview'}
            </h1>
            <div style={{ fontSize: 13, color: '#8a8a8a' }}>Friday, May 23, 2026</div>
          </div>

          {/* Content area */}
          <div style={{ flex: 1, overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
            {activeNav === 'overview'
              ? <OverviewContent />
              : activeNav === 'contexts'
              ? <ContextContent />
              : activeNav === 'privacy'
              ? <PrivacyContent />
              : activeNav === 'settings'
              ? <SettingsContent />
              : <ComingSoon title={currentNav?.label} />
            }
          </div>
        </main>
      </div>
    </div>
  )
}
