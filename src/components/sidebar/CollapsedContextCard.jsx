import { useState } from 'react'
import { AppIcon } from './appIcons.jsx'

const N0   = '#FFFFFF'
const N50  = '#F5F5F5'
const N200 = '#DEDEDE'
const N400 = '#A0A0A0'
const N800 = '#242424'
const MS_BLUE = '#0067C0'
const FONT = '"Segoe UI Variable", "Segoe UI", system-ui, sans-serif'

const UNIVERSITY_FILES = [
  { icon: 'pdf',         name: 'Research_Paper_Draft.pdf', time: 'Yesterday'  },
  { icon: 'notion_file', name: 'Lecture_Notes_Week8',       time: '2 days ago' },
  { icon: 'word',        name: 'Assignment_3_Final.docx',   time: '3 days ago' },
]

const PERSONAL_FILES = [
  { icon: 'pdf',  name: 'Tax_Return_2025.pdf', time: '1 week ago'  },
  { icon: 'word', name: 'CV_Latest.docx',       time: '2 weeks ago' },
]

function FileRow({ iconVariant, name, timestamp }) {
  const [hov, setHov] = useState(false)
  return (
    <div
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      style={{
        display: 'flex', alignItems: 'center', gap: 10,
        padding: '8px 0',
        backgroundColor: hov ? N50 : 'transparent',
        borderRadius: 4,
        transition: 'background 150ms cubic-bezier(0,0,0,1)',
      }}
    >
      <AppIcon variant={iconVariant} size={28} />
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{
          fontSize: 12, fontWeight: 500, color: N800, fontFamily: FONT,
          whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis',
        }}>{name}</div>
        <div style={{ fontSize: 10, color: N400, fontFamily: FONT, marginTop: 1 }}>{timestamp}</div>
      </div>
      <span style={{ fontSize: 11, fontWeight: 500, color: MS_BLUE, cursor: 'pointer', flexShrink: 0, fontFamily: FONT }}>
        Open
      </span>
    </div>
  )
}

/* isExpanded is fully controlled by the parent — no local expanded state.
   This prevents two cards being simultaneously open and stale state on sidebar close. */
export default function CollapsedContextCard({ name, dotColor, lastUsed, appIcons, isExpanded = false, onExpand, onCollapse, onSwitch }) {
  const [hov, setHov] = useState(false)
  const [switchHov, setSwitchHov] = useState(false)

  const files = name === 'University' ? UNIVERSITY_FILES : PERSONAL_FILES

  function handleToggle() {
    if (isExpanded) onCollapse?.()
    else onExpand?.()
  }

  return (
    <div
      style={{
        backgroundColor: N0,
        border: `1px solid ${hov && !isExpanded ? '#c5c5c5' : N200}`,
        borderRadius: 8,
        overflow: 'hidden',
        maxHeight: isExpanded ? 400 : 68,
        transition: 'max-height 300ms cubic-bezier(0,0,0,1), border-color 150ms cubic-bezier(0,0,0,1)',
        cursor: 'pointer',
      }}
      role="button"
      tabIndex={0}
      aria-expanded={isExpanded}
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      onClick={handleToggle}
      onKeyDown={e => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault()
          handleToggle()
        }
      }}
    >
      {/* ── Header row ── */}
      <div style={{
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        padding: '12px 16px', gap: 8,
      }}>
        {/* Left: dot + name + subtitle */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, minWidth: 0, flex: 1 }}>
          <div style={{
            width: 8, height: 8, borderRadius: '50%',
            backgroundColor: dotColor, flexShrink: 0,
          }} />
          <div style={{ minWidth: 0 }}>
            <div style={{ fontSize: 14, fontWeight: 500, color: N800, fontFamily: FONT, lineHeight: 1.2 }}>
              {name}
            </div>
            <div style={{ fontSize: 11, color: N400, fontFamily: FONT, marginTop: 2 }}>
              {lastUsed}
            </div>
          </div>
        </div>

        {/* Right: app icons + chevron */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 4, flexShrink: 0 }}>
          {appIcons.map(v => (
            <AppIcon key={v} variant={v} size={24} />
          ))}
          <div style={{ marginLeft: 6 }}>
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#C0C0C0" strokeWidth="2.2" strokeLinecap="round">
              <path d={isExpanded ? 'M6 15l6-6 6 6' : 'M6 9l6 6 6-6'} />
            </svg>
          </div>
        </div>
      </div>

      {/* ── Expanded: file list + switch CTA ── */}
      <div style={{ padding: '0 16px 14px', borderTop: `1px solid #F5F5F5` }}>
        <div style={{ fontSize: 11, fontWeight: 600, letterSpacing: '0.01em', color: N400, fontFamily: FONT, marginBottom: 4, paddingTop: 10 }}>
          Recent files
        </div>
        {files.map((f, i) => (
          <FileRow key={i} iconVariant={f.icon} name={f.name} timestamp={f.time} />
        ))}

        {/* Switch to this context */}
        <div style={{ marginTop: 12, paddingTop: 12, borderTop: `1px solid #F5F5F5` }}>
          <button
            onClick={e => { e.stopPropagation(); onSwitch?.() }}
            onMouseEnter={() => setSwitchHov(true)}
            onMouseLeave={() => setSwitchHov(false)}
            style={{
              width: '100%', height: 36, borderRadius: 100, cursor: 'pointer',
              border: `1.5px solid ${MS_BLUE}`,
              backgroundColor: switchHov ? '#EBF3FB' : 'transparent',
              color: MS_BLUE, fontSize: 13, fontWeight: 600,
              fontFamily: FONT,
              transition: 'background-color 150ms cubic-bezier(0,0,0,1)',
            }}
          >
            Switch to {name}
          </button>
        </div>
      </div>
    </div>
  )
}
