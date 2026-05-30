import { Button } from '@fluentui/react-components'

const blue  = '#0067c0'
const green = '#107C10'
const gray  = '#8a8a8a'
const red   = '#d32f2f'

/* ─── Toggle on ──────────────────────────────────────────────── */
function ToggleOn() {
  return (
    <div style={{
      position: 'relative', width: 44, height: 24, borderRadius: 12,
      backgroundColor: blue, flexShrink: 0,
      boxShadow: 'inset 0 0 0 1px rgba(0,0,0,0.06)',
    }}>
      <div style={{
        position: 'absolute', right: 2, top: 2,
        width: 20, height: 20, borderRadius: '50%',
        backgroundColor: 'white',
        boxShadow: '0 1px 3px rgba(0,0,0,0.22)',
      }} />
    </div>
  )
}

/* ─── Section label ───────────────────────────────────────────── */
function SectionLabel({ children }) {
  return (
    <div style={{
      fontSize: 11, fontWeight: 600,
      textTransform: 'uppercase', letterSpacing: '0.05em',
      color: '#707070',
    }}>
      {children}
    </div>
  )
}

/* ─── Permission icons ────────────────────────────────────────── */
function PermissionIcon({ kind }) {
  const isRestricted = ['doc-lock', 'globe', 'keyboard', 'chat'].includes(kind)
  const color = isRestricted ? gray : blue
  const base = {
    fill: 'none', stroke: color,
    strokeLinecap: 'round', strokeLinejoin: 'round',
  }

  if (kind === 'calendar') return (
    <svg viewBox="0 0 24 24" width="20" height="20" style={{ flexShrink: 0 }} {...base} strokeWidth="1.8">
      <rect x="3" y="5" width="18" height="16" rx="2" />
      <path d="M8 3v4M16 3v4M3 10h18" />
    </svg>
  )
  if (kind === 'apps') return (
    <svg viewBox="0 0 24 24" width="20" height="20" style={{ flexShrink: 0 }} {...base} strokeWidth="1.8">
      <rect x="3" y="3" width="7" height="7" rx="1.5" />
      <rect x="14" y="3" width="7" height="7" rx="1.5" />
      <rect x="3" y="14" width="7" height="7" rx="1.5" />
      <rect x="14" y="14" width="7" height="7" rx="1.5" />
    </svg>
  )
  if (kind === 'document') return (
    <svg viewBox="0 0 24 24" width="20" height="20" style={{ flexShrink: 0 }} {...base} strokeWidth="1.8">
      <path d="M6 3h8l4 4v14H6z" />
      <path d="M14 3v5h5" />
    </svg>
  )
  if (kind === 'window') return (
    <svg viewBox="0 0 24 24" width="20" height="20" style={{ flexShrink: 0 }} {...base} strokeWidth="1.8">
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="M3 9h18" />
    </svg>
  )
  if (kind === 'doc-lock') return (
    <svg viewBox="0 0 24 24" width="20" height="20" style={{ flexShrink: 0 }} {...base} strokeWidth="1.7">
      <path d="M6 3h8l4 4v14H6z" />
      <path d="M14 3v5h5" />
      <rect x="13" y="13" width="6" height="5" rx="1" />
      <path d="M14.5 13v-1.1a1.5 1.5 0 0 1 3 0V13" />
    </svg>
  )
  if (kind === 'globe') return (
    <svg viewBox="0 0 24 24" width="20" height="20" style={{ flexShrink: 0 }} {...base} strokeWidth="1.7">
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18" />
      <path d="M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18" />
    </svg>
  )
  if (kind === 'keyboard') return (
    <svg viewBox="0 0 24 24" width="20" height="20" style={{ flexShrink: 0 }} {...base} strokeWidth="1.7">
      <rect x="3" y="6" width="18" height="12" rx="2" />
      <path d="M6 10h.01M9 10h.01M12 10h.01M15 10h.01M18 10h.01M7 14h10" />
    </svg>
  )
  if (kind === 'chat') return (
    <svg viewBox="0 0 24 24" width="20" height="20" style={{ flexShrink: 0 }} {...base} strokeWidth="1.7">
      <path d="M4 5h16v10H9l-5 4z" />
      <path d="M8 9h8M8 12h5" />
    </svg>
  )
  if (kind === 'shield') return (
    <svg viewBox="0 0 24 24" width="20" height="20" style={{ flexShrink: 0 }} {...base} strokeWidth="1.8">
      <path d="M12 3l7 3v5c0 5-3 8.5-7 10-4-1.5-7-5-7-10V6z" />
      <path d="M9.5 12.2l1.8 1.8 3.8-4" />
    </svg>
  )
  if (kind === 'folder') return (
    <svg viewBox="0 0 24 24" width="20" height="20" style={{ flexShrink: 0 }} {...base} strokeWidth="1.8">
      <path d="M3 7.5A2.5 2.5 0 0 1 5.5 5H10l2 2h6.5A2.5 2.5 0 0 1 21 9.5v8A2.5 2.5 0 0 1 18.5 20h-13A2.5 2.5 0 0 1 3 17.5z" />
    </svg>
  )
  return null
}

/* ─── Lock badge ──────────────────────────────────────────────── */
function LockBadge() {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 6, color: gray }}>
      <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0 }}>
        <rect x="6" y="11" width="12" height="9" rx="2" />
        <path d="M8 11V8a4 4 0 0 1 8 0v3" />
      </svg>
      <span style={{ fontSize: 10, fontWeight: 600, letterSpacing: '0.04em', color: gray }}>RESTRICTED</span>
    </div>
  )
}

/* ─── Permission row (CAN see) ────────────────────────────────── */
function PermissionRow({ kind, title, description }) {
  return (
    <div style={{
      display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between',
      borderRadius: 8, border: '1px solid #e5e5e5',
      backgroundColor: 'white', padding: '14px 16px',
      boxShadow: '0 2px 3px rgba(0,0,0,0.06)',
      marginBottom: 8,
    }}>
      {/* Left: icon + text */}
      <div style={{ display: 'flex', alignItems: 'flex-start', gap: 12, minWidth: 0 }}>
        <div style={{ marginTop: 2, flexShrink: 0 }}>
          <PermissionIcon kind={kind} />
        </div>
        <div style={{ minWidth: 0 }}>
          <div style={{ fontSize: 14, fontWeight: 600, color: '#1f1f1f' }}>{title}</div>
          <div style={{ marginTop: 4, fontSize: 12, lineHeight: 1.4, color: gray, maxWidth: 320 }}>
            {description}
          </div>
        </div>
      </div>

      {/* Right: toggle */}
      <div style={{ marginLeft: 24, display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 6, flexShrink: 0 }}>
        <span style={{ fontSize: 10, fontWeight: 700, letterSpacing: '0.04em', color: green }}>ENABLED</span>
        <ToggleOn />
      </div>
    </div>
  )
}

/* ─── Restricted row (CANNOT see) ────────────────────────────── */
function RestrictedRow({ kind, title, description }) {
  return (
    <div style={{
      display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between',
      borderRadius: 8, border: '1px solid #e5e5e5',
      backgroundColor: 'white', padding: '14px 16px',
      boxShadow: '0 2px 3px rgba(0,0,0,0.06)',
      marginBottom: 8,
    }}>
      {/* Left: icon + text */}
      <div style={{ display: 'flex', alignItems: 'flex-start', gap: 12, minWidth: 0 }}>
        <div style={{ marginTop: 2, flexShrink: 0 }}>
          <PermissionIcon kind={kind} />
        </div>
        <div style={{ minWidth: 0 }}>
          <div style={{ fontSize: 14, fontWeight: 600, color: '#1f1f1f' }}>{title}</div>
          <div style={{ marginTop: 4, fontSize: 12, lineHeight: 1.4, color: gray, maxWidth: 320 }}>
            {description}
          </div>
        </div>
      </div>

      {/* Right: lock badge */}
      <div style={{ marginLeft: 24, paddingTop: 2, flexShrink: 0 }}>
        <LockBadge />
      </div>
    </div>
  )
}

/* ─── Folder row ──────────────────────────────────────────────── */
function FolderRow({ name, path }) {
  return (
    <div style={{
      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      borderRadius: 8, border: '1px solid #e5e5e5',
      backgroundColor: 'white', padding: '12px 16px',
      boxShadow: '0 2px 3px rgba(0,0,0,0.06)',
      marginBottom: 6,
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        <PermissionIcon kind="folder" />
        <div>
          <div style={{ fontSize: 14, fontWeight: 600, color: '#1f1f1f' }}>{name}</div>
          <div style={{ marginTop: 2, fontSize: 11, color: gray }}>{path}</div>
        </div>
      </div>
      <Button
        appearance="outline"
        size="small"
        style={{ color: red, borderColor: red, flexShrink: 0 }}
      >
        Revoke access
      </Button>
    </div>
  )
}

/* ─── PrivacyContent — renders inside Dashboard main area ─────── */
export function PrivacyContent() {
  return (
    <div style={{ flex: 1, overflow: 'auto', backgroundColor: '#f4f3f8', padding: '28px 40px' }}>

      {/* Info banner */}
      <div style={{
        display: 'flex', alignItems: 'center', gap: 14,
        borderRadius: 8, border: '1px solid #c2d9f8',
        backgroundColor: '#e8f4ff', padding: '14px 20px',
        marginBottom: 28,
      }}>
        <div style={{ color: blue, flexShrink: 0 }}>
          <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 3l7 3v5c0 5-3 8.5-7 10-4-1.5-7-5-7-10V6z" />
            <path d="M9.5 12.2l1.8 1.8 3.8-4" />
          </svg>
        </div>
        <div style={{ fontSize: 14, color: '#1f1f1f', lineHeight: 1.5 }}>
          Flow processes everything locally on your device.{' '}
          <span style={{ fontWeight: 700 }}>Nothing is uploaded to the cloud. Ever.</span>
        </div>
      </div>

      {/* CAN / CANNOT grid */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 28, marginBottom: 28 }}>

        {/* Left: CAN see */}
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 14 }}>
            <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke={green} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0 }}>
              <path d="M20 7L9 18l-5-5" />
            </svg>
            <span style={{ fontSize: 14, fontWeight: 600, color: green }}>Flow CAN see</span>
          </div>
          <PermissionRow kind="calendar" title="Calendar Events"
            description="Event titles, times, and attendee count only. Never the event body or notes." />
          <PermissionRow kind="apps" title="App Usage Patterns"
            description="Which apps are open and in focus. Never the content inside them." />
          <PermissionRow kind="document" title="File Names in Granted Folders"
            description="File names and folder structure only. Never file contents." />
          <PermissionRow kind="window" title="Active Window Titles"
            description="The title of the active window. Never the window content." />
        </div>

        {/* Right: CANNOT see */}
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 14 }}>
            <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke={gray} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0 }}>
              <path d="M5 12h14" />
            </svg>
            <span style={{ fontSize: 14, fontWeight: 600, color: gray }}>Flow CANNOT see</span>
          </div>
          <RestrictedRow kind="doc-lock" title="File Contents"
            description="Flow never reads what's inside any file. Only file names." />
          <RestrictedRow kind="globe" title="Browser History"
            description="Web browsing activity is completely private and inaccessible to Flow." />
          <RestrictedRow kind="keyboard" title="Keystrokes & Typed Text"
            description="Flow never records what you type. No keystroke logging of any kind." />
          <RestrictedRow kind="chat" title="Personal Messages"
            description="Email contents, chat messages, and documents are never read." />
        </div>
      </div>

      {/* Folder access */}
      <div style={{ marginBottom: 28 }}>
        <SectionLabel>Folder Access</SectionLabel>
        <div style={{ marginTop: 8, marginBottom: 14, fontSize: 13, lineHeight: 1.5, color: gray }}>
          These are the specific folders Flow has permission to read. You granted access during setup. Revoke any folder at any time.
        </div>
        <FolderRow name="Design Projects" path="C:/Users/tanis/Design" />
        <FolderRow name="University"      path="C:/Users/tanis/University" />
        <FolderRow name="Documents"       path="C:/Users/tanis/Documents" />
        <div
          style={{ marginTop: 6, fontSize: 13, color: blue, cursor: 'pointer' }}
          onMouseOver={e => e.currentTarget.style.textDecoration = 'underline'}
          onMouseOut={e => e.currentTarget.style.textDecoration = 'none'}
        >
          + Grant access to another folder
        </div>
      </div>

      {/* Data retention */}
      <div style={{
        borderRadius: 8, border: '1px solid #e5e5e5',
        backgroundColor: 'white', padding: '16px 20px',
        boxShadow: '0 2px 3px rgba(0,0,0,0.06)',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 16,
      }}>
        <div>
          <div style={{ fontSize: 14, fontWeight: 600, color: '#1f1f1f' }}>Data Retention</div>
          <div style={{ marginTop: 4, fontSize: 12, color: gray }}>Flow keeps prediction history for:</div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 12, flexShrink: 0 }}>
          {/* 30-day dropdown (decorative) */}
          <div style={{
            display: 'flex', alignItems: 'center', gap: 10,
            height: 32, padding: '0 12px',
            borderRadius: 4, border: '1px solid #d1d1d1',
            backgroundColor: 'white', cursor: 'pointer',
            fontSize: 13, color: '#1f1f1f',
          }}>
            30 days
            <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="#707070" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <path d="M6 9l6 6 6-6" />
            </svg>
          </div>

          <Button
            appearance="outline"
            style={{ color: red, borderColor: red }}
          >
            Delete all Flow data
          </Button>
        </div>
      </div>

    </div>
  )
}

/* ─── Default export (standalone) ────────────────────────────── */
export default function Privacy() {
  return <PrivacyContent />
}
