import { useState } from 'react'
import { Button, Input } from '@fluentui/react-components'
import illustration from '../../../flow-illustration 2.png'
import flowLogo from '../../../flow-logo.png'

const FLOW_PURPLE       = '#6C5CF5'
const FLOW_PURPLE_LIGHT = '#f0effe'
const MS_BLUE  = '#0067c0'
const GREEN    = '#38a169'
const ORANGE   = '#e65100'
const PURPLE_S = '#ab47bc'

const N900 = '#141414'
const N800 = '#1f1f1f'
const N500 = '#767676'
const N400 = '#8a8a8a'
const N200 = '#e5e5e5'

const TILES = [
  { label: 'Work',      letter: 'W', bg: MS_BLUE  },
  { label: 'Study',     letter: 'S', bg: PURPLE_S },
  { label: 'Personal',  letter: 'P', bg: GREEN    },
  { label: 'Freelance', letter: 'F', bg: ORANGE   },
]

function ContextTile({ label, letter, bg, active, onClick }) {
  const [hov, setHov] = useState(false)
  return (
    <button
      type="button"
      onClick={onClick}
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      style={{
        display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8,
        borderRadius: 8,
        border: active ? `1.5px solid ${FLOW_PURPLE}` : `1px solid ${hov ? '#c5c5c5' : N200}`,
        backgroundColor: active ? FLOW_PURPLE_LIGHT : (hov ? '#fafafa' : '#ffffff'),
        padding: '16px 12px',
        cursor: 'pointer',
        transition: 'background-color 150ms cubic-bezier(0,0,0,1), border-color 150ms cubic-bezier(0,0,0,1)',
        boxShadow: '0 1px 2px rgba(0,0,0,0.03)',
      }}
    >
      {/* Avatar */}
      <div style={{
        width: 36, height: 36, borderRadius: 6,
        backgroundColor: bg,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        fontSize: 14, fontWeight: 600, color: '#ffffff',
        boxShadow: active ? `0 0 0 4px rgba(108,92,245,0.18)` : 'none',
        transition: 'box-shadow 150ms',
      }}>
        {letter}
      </div>
      {/* Label */}
      <span style={{ fontSize: 13, fontWeight: 600, color: N800 }}>{label}</span>
    </button>
  )
}

export default function OnboardingScreen2({ contextName, setContextName, onNext, onBack }) {
  const [activeTile, setActiveTile] = useState(null)

  function handleTileClick(label) {
    setActiveTile(label)
    setContextName(label)
  }

  function handleInputChange(e, data) {
    setContextName(data.value)
    setActiveTile(null)
  }

  const canContinue = contextName.trim().length > 0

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

          {/* Flow mark */}
          <img src={flowLogo} alt="Flow" style={{ display: 'block', width: 40, height: 40, objectFit: 'contain', marginBottom: 24 }} />

          {/* Eyebrow */}
          <div style={{
            fontSize: 11, fontWeight: 600,
            letterSpacing: '0.1em', textTransform: 'uppercase',
            color: FLOW_PURPLE, marginBottom: 16,
          }}>
            Step 1 of 3 — Your first context
          </div>

          {/* Headline */}
          <h1 style={{
            fontSize: 32, fontWeight: 700, lineHeight: 1.2,
            color: N900, margin: '0 0 8px',
          }}>
            What do you call this<br />work mode?
          </h1>

          {/* Body */}
          <p style={{
            fontSize: 14, lineHeight: 1.65, color: '#424242',
            maxWidth: 470, margin: '0 0 24px',
          }}>
            Give it a name you'll recognise. You can always rename it later.
          </p>

          {/* Input */}
          <Input
            value={contextName}
            onChange={handleInputChange}
            placeholder="e.g. Client Work, University, Design..."
            size="large"
            style={{ width: '100%' }}
          />

          {/* "Or pick a type" label */}
          <div style={{
            fontSize: 11, fontWeight: 600,
            letterSpacing: '0.08em', textTransform: 'uppercase',
            color: N400, marginTop: 20, marginBottom: 12,
          }}>
            Or pick a type
          </div>

          {/* 2×2 tile grid */}
          <div style={{
            display: 'grid', gridTemplateColumns: '1fr 1fr',
            gap: 8, marginBottom: 32,
          }}>
            {TILES.map(t => (
              <ContextTile
                key={t.label}
                {...t}
                active={activeTile === t.label}
                onClick={() => handleTileClick(t.label)}
              />
            ))}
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
                height: 40, padding: '0 28px',
                borderRadius: 4, fontSize: 14, fontWeight: 600,
                boxShadow: '0 6px 18px rgba(108,92,245,0.22)',
              } : {
                height: 40, padding: '0 28px',
                borderRadius: 4, fontSize: 14, fontWeight: 600,
              }}
            >
              Continue →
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
