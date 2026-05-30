import { useState } from 'react'
import { Button } from '@fluentui/react-components'
import illustration from '../../../flow-illustration 3.png'

const FLOW_PURPLE        = '#6C5CF5'
const FLOW_PURPLE_LIGHT  = '#f0effe'
const FLOW_PURPLE_BORDER = '#c4bbfb'
const N900 = '#141414'
const N800 = '#1f1f1f'
const N400 = '#8a8a8a'

const ALL_FOLDERS = [
  { name: 'Documents',        path: 'C:/Users/[user]/Documents'  },
  { name: 'Design Projects',  path: 'C:/Users/[user]/Design'     },
  { name: 'University',       path: 'C:/Users/[user]/University' },
]

/* ─── Custom folder row with inline checkbox ──────────────────── */
function FolderRow({ name, path, checked, onToggle }) {
  const [hov, setHov] = useState(false)
  return (
    <button
      type="button"
      onClick={onToggle}
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      style={{
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        width: '100%', textAlign: 'left',
        borderRadius: 8,
        border: checked
          ? `1px solid ${FLOW_PURPLE_BORDER}`
          : `1px solid ${hov ? '#c5c5c5' : '#e5e5e5'}`,
        backgroundColor: checked
          ? FLOW_PURPLE_LIGHT
          : (hov ? '#fafafa' : '#ffffff'),
        padding: '14px 16px',
        marginBottom: 8, cursor: 'pointer',
        transition: 'background-color 150ms cubic-bezier(0,0,0,1), border-color 150ms cubic-bezier(0,0,0,1)',
        boxShadow: '0 1px 2px rgba(0,0,0,.04)',
      }}
    >
      {/* Left: folder icon + text */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="#0067c0" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0 }}>
          <path d="M3 7.5A2.5 2.5 0 0 1 5.5 5H10l2 2h6.5A2.5 2.5 0 0 1 21 9.5v8A2.5 2.5 0 0 1 18.5 20h-13A2.5 2.5 0 0 1 3 17.5z" />
        </svg>
        <div>
          <div style={{ fontSize: 14, fontWeight: 600, color: N800 }}>{name}</div>
          <div style={{ fontSize: 11, color: N400, marginTop: 2 }}>{path}</div>
        </div>
      </div>

      {/* Right: custom checkbox */}
      <div style={{
        width: 22, height: 22, borderRadius: 4, flexShrink: 0,
        border: checked ? `1.5px solid ${FLOW_PURPLE}` : '1.5px solid #d1d1d1',
        backgroundColor: checked ? FLOW_PURPLE : '#ffffff',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        transition: 'background-color 150ms, border-color 150ms',
      }}>
        {checked && (
          <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M5 12l4 4 10-10" />
          </svg>
        )}
      </div>
    </button>
  )
}

export default function OnboardingScreen3({ contextName, selectedFolders, setSelectedFolders, onNext, onBack }) {
  function toggleFolder(name) {
    setSelectedFolders(prev =>
      prev.includes(name) ? prev.filter(f => f !== name) : [...prev, name]
    )
  }

  const checkedCount = selectedFolders.length
  const canContinue  = checkedCount > 0
  const ctaLabel     = canContinue
    ? `Grant access to ${checkedCount} folder${checkedCount !== 1 ? 's' : ''} →`
    : 'Select at least one folder'

  const displayName = contextName.trim() || 'this context'

  return (
    <div style={{ flex: 1, display: 'flex', overflow: 'hidden' }}>

      {/* ── Left column ── */}
      <div style={{
        width: '45%', flexShrink: 0,
        display: 'flex', alignItems: 'center',
        padding: '48px 64px',
        overflowY: 'auto',
      }}>
        <div style={{ maxWidth: 520, width: '100%' }}>

          {/* Eyebrow */}
          <div style={{
            fontSize: 11, fontWeight: 600,
            letterSpacing: '0.1em', textTransform: 'uppercase',
            color: FLOW_PURPLE, marginBottom: 16,
          }}>
            Step 2 of 3 — Folder access
          </div>

          {/* Headline */}
          <h1 style={{
            fontSize: 32, fontWeight: 700, lineHeight: 1.2,
            color: N900, margin: '0 0 8px',
          }}>
            What can Flow see for {displayName}?
          </h1>

          {/* Body */}
          <p style={{
            fontSize: 14, lineHeight: 1.65, color: '#424242',
            maxWidth: 500, margin: '0 0 24px',
          }}>
            Choose which folders belong to this context. Flow reads file names
            and structure only — never file contents.
          </p>

          {/* Folder rows */}
          <div style={{ marginBottom: 8 }}>
            {ALL_FOLDERS.map(f => (
              <FolderRow
                key={f.name}
                name={f.name}
                path={f.path}
                checked={selectedFolders.includes(f.name)}
                onToggle={() => toggleFolder(f.name)}
              />
            ))}
          </div>

          {/* Add another folder link */}
          <button
            type="button"
            style={{
              background: 'none', border: 'none', padding: 0,
              fontSize: 13, fontWeight: 500, color: '#0067c0',
              cursor: 'pointer', marginBottom: 16,
            }}
            onMouseOver={e => e.currentTarget.style.color = '#0055a5'}
            onMouseOut={e => e.currentTarget.style.color = '#0067c0'}
          >
            + Add another folder
          </button>

          {/* Privacy note */}
          <div style={{ fontSize: 11, color: N400, fontStyle: 'italic', lineHeight: 1.5, marginBottom: 40 }}>
            You can change folder access any time<br />in Privacy &amp; Control.
          </div>

          {/* Nav row */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <Button
              appearance="subtle"
              onClick={onBack}
              style={{ fontSize: 14, color: '#424242' }}
            >
              Back
            </Button>
            <Button
              appearance="primary"
              onClick={onNext}
              disabled={!canContinue}
              style={canContinue ? {
                backgroundColor: FLOW_PURPLE,
                borderColor: FLOW_PURPLE,
                height: 40, padding: '0 24px',
                borderRadius: 4, fontSize: 14, fontWeight: 600,
                boxShadow: '0 6px 18px rgba(108,92,245,0.22)',
              } : {
                height: 40, padding: '0 24px',
                borderRadius: 4, fontSize: 14,
              }}
            >
              {ctaLabel}
            </Button>
          </div>
        </div>
      </div>

      {/* ── Right column ── */}
      <div style={{ flex: 1, position: 'relative', backgroundColor: '#f7f7f7', overflow: 'hidden' }}>
        <img
          src={illustration}
          alt=""
          draggable={false}
          style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
        />
      </div>

    </div>
  )
}
