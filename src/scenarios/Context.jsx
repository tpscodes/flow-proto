import { useState } from 'react'
import { Button, Input } from '@fluentui/react-components'

const blue   = '#0067c0'
const purple = '#6C5CF5'

/* ─── App icons (extended) ────────────────────────────────────── */
function AppIcon({ kind, size = 22 }) {
  const s = size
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
      <circle cx="14" cy="14" r="13" fill="#fff" stroke="#e0e0e0" strokeWidth="0.5" />
      <path d="M14 14L6.5 1.7A13 13 0 0 1 26.3 10H14z"   fill="#ea4335" />
      <path d="M14 14h12.3A13 13 0 0 1 14 27z"           fill="#34a853" />
      <path d="M14 14L8.1 24.2A13 13 0 0 1 6.5 1.7z"     fill="#fbbc04" />
      <circle cx="14" cy="14" r="5.6" fill="#4285f4" stroke="#fff" strokeWidth="1.5" />
    </svg>
  )
  if (kind === 'powerpoint') return (
    <svg viewBox="0 0 28 28" width={s} height={s} style={{ flexShrink: 0 }}>
      <rect x="1" y="1" width="26" height="26" rx="7" fill="#C43E1C" />
      <text x="6.2" y="19.6" fontSize="13" fontWeight="700" fill="#fff" fontFamily="Segoe UI,Arial,sans-serif">P</text>
    </svg>
  )
  if (kind === 'teams') return (
    <svg viewBox="0 0 28 28" width={s} height={s} style={{ flexShrink: 0 }}>
      <rect x="1" y="1" width="26" height="26" rx="7" fill="#4b53bc" />
      <text x="5" y="19.5" fontSize="11" fontWeight="700" fill="#fff" fontFamily="Segoe UI,Arial,sans-serif">Te</text>
    </svg>
  )
  if (kind === 'excel') return (
    <svg viewBox="0 0 28 28" width={s} height={s} style={{ flexShrink: 0 }}>
      <rect x="1" y="1" width="26" height="26" rx="7" fill="#1d6f42" />
      <text x="6.5" y="19.5" fontSize="12" fontWeight="700" fill="#fff" fontFamily="Segoe UI,Arial,sans-serif">X</text>
    </svg>
  )
  if (kind === 'calculator') return (
    <svg viewBox="0 0 28 28" width={s} height={s} style={{ flexShrink: 0 }}>
      <rect x="1" y="1" width="26" height="26" rx="7" fill="#0078d4" />
      <rect x="7" y="6" width="14" height="5" rx="1.5" fill="white" opacity="0.9" />
      <rect x="7" y="13" width="4" height="4" rx="1" fill="white" opacity="0.7" />
      <rect x="12" y="13" width="4" height="4" rx="1" fill="white" opacity="0.7" />
      <rect x="17" y="13" width="4" height="4" rx="1" fill="white" opacity="0.7" />
      <rect x="7" y="19" width="4" height="4" rx="1" fill="white" opacity="0.7" />
      <rect x="12" y="19" width="4" height="4" rx="1" fill="white" opacity="0.7" />
      <rect x="17" y="19" width="4" height="4" rx="1" fill="white" opacity="0.7" />
    </svg>
  )
  if (kind === 'vscode') return (
    <svg viewBox="0 0 28 28" width={s} height={s} style={{ flexShrink: 0 }}>
      <rect x="1" y="1" width="26" height="26" rx="7" fill="#0065a9" />
      <text x="5" y="19.5" fontSize="10" fontWeight="700" fill="#fff" fontFamily="Segoe UI,Arial,sans-serif">VS</text>
    </svg>
  )
  if (kind === 'terminal') return (
    <svg viewBox="0 0 28 28" width={s} height={s} style={{ flexShrink: 0 }}>
      <rect x="1" y="1" width="26" height="26" rx="7" fill="#12141f" />
      <text x="5" y="17" fontSize="11" fontWeight="700" fill="#00ddff" fontFamily="monospace">&gt;_</text>
    </svg>
  )
  if (kind === 'github') return (
    <svg viewBox="0 0 28 28" width={s} height={s} style={{ flexShrink: 0 }}>
      <rect x="1" y="1" width="26" height="26" rx="7" fill="#24292e" />
      <path d="M14 5a9 9 0 0 0-2.84 17.53c.44.08.6-.2.6-.43v-1.5c-2.48.54-3-1.2-3-1.2-.4-1.02-1-1.3-1-1.3-.8-.56.06-.55.06-.55.9.06 1.37.92 1.37.92.8 1.37 2.1.97 2.6.74.08-.58.31-.97.57-1.19-1.98-.22-4.06-.99-4.06-4.42 0-.98.35-1.78.92-2.4-.09-.23-.4-1.14.09-2.37 0 0 .75-.24 2.46.92A8.56 8.56 0 0 1 14 9.3c.76 0 1.52.1 2.23.3 1.71-1.16 2.46-.92 2.46-.92.49 1.23.18 2.14.09 2.37.57.62.92 1.42.92 2.4 0 3.44-2.09 4.2-4.08 4.41.32.28.6.82.6 1.66v2.46c0 .24.16.52.61.43A9 9 0 0 0 14 5z" fill="white" />
    </svg>
  )
  if (kind === 'notion') return (
    <svg viewBox="0 0 28 28" width={s} height={s} style={{ flexShrink: 0 }}>
      <rect x="1" y="1" width="26" height="26" rx="7" fill="#ffffff" stroke="#e0e0e0" strokeWidth="1" />
      <text x="7.5" y="20" fontSize="14" fontWeight="700" fill="#191919" fontFamily="Georgia,serif">N</text>
    </svg>
  )
  if (kind === 'word') return (
    <svg viewBox="0 0 28 28" width={s} height={s} style={{ flexShrink: 0 }}>
      <rect x="1" y="1" width="26" height="26" rx="7" fill="#185abd" />
      <text x="5.5" y="19.5" fontSize="12" fontWeight="700" fill="#fff" fontFamily="Segoe UI,Arial,sans-serif">W</text>
    </svg>
  )
  if (kind === 'zotero') return (
    <svg viewBox="0 0 28 28" width={s} height={s} style={{ flexShrink: 0 }}>
      <rect x="1" y="1" width="26" height="26" rx="7" fill="#cc2936" />
      <text x="7" y="19.5" fontSize="12" fontWeight="700" fill="#fff" fontFamily="Segoe UI,Arial,sans-serif">Z</text>
    </svg>
  )
  /* edge / default */
  return (
    <svg viewBox="0 0 28 28" width={s} height={s} style={{ flexShrink: 0 }}>
      <circle cx="14" cy="14" r="13" fill="#eaf1ff" />
      <path d="M17.8 4.7A9 9 0 1 1 7 20.9l3-3.1a5 5 0 1 0 7.8-9.1z" fill="#0c8ce9" />
      <path d="M10.6 19.2l-3 3.1A9 9 0 0 1 7 7.1l3.1 3.1a5 5 0 0 0 .5 9z" fill="#34a853" />
    </svg>
  )
}

/* ─── SmallControl filter chip ────────────────────────────────── */
function SmallControl({ label, active, onClick }) {
  return (
    <div
      onClick={onClick}
      style={{
        display: 'inline-flex', alignItems: 'center',
        height: 30, padding: '0 14px',
        borderRadius: 15,
        border: `1px solid ${active ? blue : '#d0d0d0'}`,
        backgroundColor: active ? '#e8f4ff' : 'white',
        color: active ? blue : '#424242',
        fontSize: 13, fontWeight: active ? 600 : 400,
        cursor: 'pointer', userSelect: 'none',
        transition: 'all 120ms',
      }}
    >
      {label}
    </div>
  )
}

/* ─── Confidence dots ─────────────────────────────────────────── */
function ConfidenceDots({ level }) {
  return (
    <div style={{ display: 'flex', gap: 4, alignItems: 'center' }}>
      {[1, 2, 3].map(i => (
        <div
          key={i}
          style={{
            width: 9, height: 9, borderRadius: '50%',
            backgroundColor: i <= level ? blue : '#e0e0e0',
            transition: 'background-color 150ms',
          }}
        />
      ))}
    </div>
  )
}

/* ─── Context row ─────────────────────────────────────────────── */
function ContextRow({ initials, avatarColor, title, badge, subtitle, apps, confidenceLevel, confidenceLabel, confidenceColor, evidence, lastUsed }) {
  const [hovered, setHovered] = useState(false)

  const BADGE_STYLES = {
    ACTIVE:      { bg: '#d9e8f9', color: '#0a59a4' },
    LEARNING:    { bg: '#fff4e6', color: '#995c00' },
    ESTABLISHED: { bg: '#e6f4ea', color: '#1a7031' },
  }
  const bs = badge ? (BADGE_STYLES[badge] ?? { bg: '#f0f0f0', color: '#424242' }) : null

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        display: 'flex', alignItems: 'center',
        minHeight: 80, padding: '0 24px',
        borderBottom: '1px solid #f0f0f0',
        backgroundColor: hovered ? '#fafafa' : 'white',
        transition: 'background-color 120ms',
        gap: 20, cursor: 'pointer',
      }}
    >
      {/* Avatar */}
      <div style={{
        width: 44, height: 44, borderRadius: '50%', flexShrink: 0,
        backgroundColor: avatarColor,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        fontSize: 15, fontWeight: 700, color: 'white', letterSpacing: '0.03em',
      }}>
        {initials}
      </div>

      {/* Title + subtitle */}
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 5, flexWrap: 'wrap' }}>
          <span style={{ fontSize: 15, fontWeight: 600, color: '#1f1f1f' }}>{title}</span>
          {badge && bs && (
            <span style={{
              fontSize: 10, fontWeight: 700, letterSpacing: '0.04em',
              padding: '2px 8px', borderRadius: 10,
              backgroundColor: bs.bg, color: bs.color,
            }}>
              {badge}
            </span>
          )}
        </div>
        <div style={{ fontSize: 12, color: '#8a8a8a', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
          {subtitle}
        </div>
      </div>

      {/* App icons */}
      <div style={{ display: 'flex', gap: 5, flexShrink: 0, alignItems: 'center' }}>
        {apps.map((kind, i) => (
          <AppIcon key={i} kind={kind} size={22} />
        ))}
      </div>

      {/* Confidence */}
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 5, flexShrink: 0, width: 88 }}>
        <ConfidenceDots level={confidenceLevel} />
        <span style={{ fontSize: 11, color: confidenceColor, fontWeight: 600 }}>{confidenceLabel}</span>
      </div>

      {/* Evidence */}
      <div style={{ fontSize: 12, color: '#a0a0a0', flexShrink: 0, width: 130, textAlign: 'right' }}>
        {evidence}
      </div>

      {/* Last used */}
      <div style={{ fontSize: 12, color: '#a0a0a0', flexShrink: 0, width: 88, textAlign: 'right' }}>
        {lastUsed}
      </div>

      {/* Hover actions */}
      <div style={{
        display: 'flex', alignItems: 'center', gap: 4, flexShrink: 0,
        opacity: hovered ? 1 : 0, transition: 'opacity 120ms',
      }}>
        <div
          style={{
            width: 30, height: 30, borderRadius: 6, flexShrink: 0,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            backgroundColor: '#f0f0f0', cursor: 'pointer', fontSize: 18, color: '#424242',
          }}
          title="More options"
        >
          ⋯
        </div>
        <div
          style={{
            width: 30, height: 30, borderRadius: 6, flexShrink: 0,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            backgroundColor: blue, cursor: 'pointer', fontSize: 15, color: 'white',
          }}
          title="Open context"
        >
          →
        </div>
      </div>
    </div>
  )
}

/* ─── Context data ────────────────────────────────────────────── */
const CONTEXTS = [
  {
    initials: 'DW', avatarColor: '#0067c0',
    title: 'Design Work', badge: 'ACTIVE',
    subtitle: 'Figma · Photoshop · After Effects · Chrome · Outlook',
    apps: ['figma', 'ps', 'ae', 'chrome'],
    confidenceLevel: 3, confidenceLabel: 'Established', confidenceColor: '#1a7031',
    evidence: '42 patterns learned', lastUsed: '2 min ago',
  },
  {
    initials: 'CP', avatarColor: purple,
    title: 'Client Presentation', badge: null,
    subtitle: 'PowerPoint · Outlook · Edge · Teams',
    apps: ['powerpoint', 'outlook', 'teams', 'chrome'],
    confidenceLevel: 2, confidenceLabel: 'Confident', confidenceColor: blue,
    evidence: '18 patterns learned', lastUsed: '1 day ago',
  },
  {
    initials: 'BR', avatarColor: '#1a7031',
    title: 'Budget Review', badge: 'ESTABLISHED',
    subtitle: 'Excel · Outlook · Calculator · Teams',
    apps: ['excel', 'outlook', 'calculator', 'teams'],
    confidenceLevel: 3, confidenceLabel: 'Established', confidenceColor: '#1a7031',
    evidence: '67 patterns learned', lastUsed: '3 days ago',
  },
  {
    initials: 'DF', avatarColor: '#424242',
    title: 'Deep Focus', badge: null,
    subtitle: 'VS Code · Terminal · GitHub · Chrome',
    apps: ['vscode', 'terminal', 'github', 'chrome'],
    confidenceLevel: 2, confidenceLabel: 'Confident', confidenceColor: blue,
    evidence: '29 patterns learned', lastUsed: '5 days ago',
  },
  {
    initials: 'RM', avatarColor: '#995c00',
    title: 'Research Mode', badge: 'LEARNING',
    subtitle: 'Chrome · Notion · Word · Zotero',
    apps: ['chrome', 'notion', 'word', 'zotero'],
    confidenceLevel: 1, confidenceLabel: 'Learning', confidenceColor: '#995c00',
    evidence: '7 patterns learned', lastUsed: '1 week ago',
  },
]

const FILTERS = ['All', 'Active', 'Learning', 'Established']

/* ─── ContextContent — renders inside Dashboard main area ─────── */
export function ContextContent() {
  const [filter, setFilter] = useState('all')
  const [search, setSearch] = useState('')

  const filtered = CONTEXTS.filter(c => {
    const matchFilter =
      filter === 'all'         ? true :
      filter === 'active'      ? c.badge === 'ACTIVE' :
      filter === 'learning'    ? c.badge === 'LEARNING' :
      filter === 'established' ? c.badge === 'ESTABLISHED' :
      true
    const matchSearch = search === '' ||
      c.title.toLowerCase().includes(search.toLowerCase())
    return matchFilter && matchSearch
  })

  return (
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>

      {/* Search + action bar */}
      <div style={{
        flexShrink: 0,
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        padding: '16px 28px',
        borderBottom: '1px solid #ebebeb',
        backgroundColor: 'white',
        gap: 16,
      }}>
        <Input
          value={search}
          onChange={e => setSearch(e.target.value)}
          placeholder="Search contexts…"
          style={{ width: 360 }}
          contentBefore={
            <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="#a0a0a0" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0 }}>
              <circle cx="11" cy="11" r="7" />
              <path d="M21 21l-4.35-4.35" />
            </svg>
          }
        />
        <Button appearance="primary" style={{ backgroundColor: blue, borderColor: blue, flexShrink: 0 }}>
          + New Context
        </Button>
      </div>

      {/* Filter + sort bar */}
      <div style={{
        flexShrink: 0,
        display: 'flex', alignItems: 'center',
        padding: '0 28px', height: 52,
        borderBottom: '1px solid #f0f0f0',
        backgroundColor: 'white',
        gap: 8,
      }}>
        {FILTERS.map(f => (
          <SmallControl
            key={f}
            label={f}
            active={filter === f.toLowerCase()}
            onClick={() => setFilter(f.toLowerCase())}
          />
        ))}
        <div style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: 8 }}>
          <span style={{ fontSize: 13, color: '#707070' }}>Sort by:</span>
          <select style={{
            fontSize: 13, color: '#1f1f1f',
            border: '1px solid #d0d0d0', borderRadius: 4,
            padding: '4px 10px', backgroundColor: 'white', cursor: 'pointer',
            outline: 'none', appearance: 'none',
            paddingRight: 24, backgroundImage: "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='10' height='6'%3E%3Cpath d='M0 0l5 6 5-6z' fill='%23707070'/%3E%3C/svg%3E\")",
            backgroundRepeat: 'no-repeat', backgroundPosition: 'right 8px center',
          }}>
            <option>Last used</option>
            <option>Name</option>
            <option>Confidence</option>
          </select>
        </div>
      </div>

      {/* Table header */}
      <div style={{
        flexShrink: 0,
        display: 'flex', alignItems: 'center',
        height: 36, padding: '0 24px', gap: 20,
        backgroundColor: '#f7f7f7',
        borderBottom: '1px solid #ebebeb',
      }}>
        <div style={{ width: 44, flexShrink: 0 }} />
        <div style={{ flex: 1, fontSize: 11, fontWeight: 600, color: '#8a8a8a', textTransform: 'uppercase', letterSpacing: '0.07em' }}>Context</div>
        <div style={{ width: 106, flexShrink: 0, fontSize: 11, fontWeight: 600, color: '#8a8a8a', textTransform: 'uppercase', letterSpacing: '0.07em' }}>Apps</div>
        <div style={{ width: 88, flexShrink: 0, fontSize: 11, fontWeight: 600, color: '#8a8a8a', textTransform: 'uppercase', letterSpacing: '0.07em', textAlign: 'center' }}>Confidence</div>
        <div style={{ width: 130, flexShrink: 0, fontSize: 11, fontWeight: 600, color: '#8a8a8a', textTransform: 'uppercase', letterSpacing: '0.07em', textAlign: 'right' }}>Evidence</div>
        <div style={{ width: 88, flexShrink: 0, fontSize: 11, fontWeight: 600, color: '#8a8a8a', textTransform: 'uppercase', letterSpacing: '0.07em', textAlign: 'right' }}>Last Used</div>
        <div style={{ width: 68, flexShrink: 0 }} />
      </div>

      {/* Scrollable rows */}
      <div style={{ flex: 1, overflow: 'auto', backgroundColor: 'white' }}>
        {filtered.length === 0 ? (
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: 200, gap: 8, color: '#a0a0a0' }}>
            <div style={{ fontSize: 32 }}>🔍</div>
            <div style={{ fontSize: 14 }}>No contexts match your filter</div>
          </div>
        ) : (
          filtered.map((ctx, i) => (
            <ContextRow key={i} {...ctx} />
          ))
        )}

      </div>
    </div>
  )
}

/* ─── Default export (standalone, in case needed) ─────────────── */
export default function Context() {
  return <ContextContent />
}
