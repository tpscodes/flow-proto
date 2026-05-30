import { useState, useEffect } from 'react'

// ─── Color constants — match ActiveContextCard.jsx exactly ────────────────────
const FLOW_PURPLE = '#6C5CF5'
const MS_BLUE     = '#0067C0'

const N0   = '#FFFFFF'
const N50  = '#F5F5F5'
const N100 = '#EFEFEF'
const N200 = '#DEDEDE'
const N400 = '#A0A0A0'
const N500 = '#767676'
const N800 = '#242424'

const FONT = '"Segoe UI Variable", "Segoe UI", system-ui, sans-serif'

// ─── Shared card shell ────────────────────────────────────────────────────────
const CARD_STYLE = {
  backgroundColor: N0,
  borderRadius: 12,
  width: 300,
  padding: 0,
  overflow: 'hidden',
  border: `1px solid ${N200}`,
  boxShadow: '0 4px 16px rgba(0,0,0,0.12)',
  fontFamily: FONT,
}

// ─── Shared divider below header ──────────────────────────────────────────────
const HEADER_DIVIDER = { borderBottom: `0.5px solid ${N100}` }

// ─── Ghost button (Snooze / Dismiss / Got it) ─────────────────────────────────
function GhostBtn({ children, onClick, style = {} }) {
  const [hov, setHov] = useState(false)
  return (
    <button
      onClick={onClick}
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      style={{
        height: 36, padding: '0 12px', borderRadius: 8,
        border: `0.5px solid ${N200}`,
        backgroundColor: hov ? N50 : N0,
        color: N500, fontSize: 13, cursor: 'pointer',
        fontFamily: FONT,
        transition: 'background-color 150ms cubic-bezier(0,0,0,1)',
        ...style,
      }}
    >
      {children}
    </button>
  )
}

// ─── Purple Switch button ─────────────────────────────────────────────────────
function SwitchBtn({ children, onClick, style = {} }) {
  const [hov, setHov] = useState(false)
  return (
    <button
      onClick={onClick}
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      style={{
        flex: 1, height: 36, borderRadius: 8, border: 'none',
        backgroundColor: hov ? '#5849e0' : FLOW_PURPLE,
        color: N0, fontSize: 13, fontWeight: 600,
        cursor: 'pointer', fontFamily: FONT,
        transition: 'background-color 150ms cubic-bezier(0,0,0,1)',
        ...style,
      }}
    >
      {children}
    </button>
  )
}

// ─── STATE 0 — Base prediction card ───────────────────────────────────────────
function StateBase({ onSwitch, onSnooze, onDismiss, onSeeContext, onWrongPrediction }) {
  return (
    <div style={CARD_STYLE}>

      {/* Header: dot + meeting name + time remaining */}
      <div style={{
        padding: '10px 14px 9px',
        display: 'flex', alignItems: 'center', gap: 8,
        ...HEADER_DIVIDER,
      }}>
        <div style={{ width: 8, height: 8, borderRadius: '50%', backgroundColor: FLOW_PURPLE, flexShrink: 0 }} />
        <span style={{ fontSize: 14, fontWeight: 600, color: N800, fontFamily: FONT, flex: 1 }}>
          Design Review
        </span>
        <span style={{ fontSize: 13, color: N400, fontFamily: FONT, flexShrink: 0 }}>
          in 12 min
        </span>
      </div>

      {/* Confidence bar */}
      <div style={{ padding: '10px 14px 0' }}>
        <div style={{ height: 3, borderRadius: 2, backgroundColor: N100 }}>
          <div style={{ height: '100%', borderRadius: 2, backgroundColor: FLOW_PURPLE, width: '78%' }} />
        </div>
      </div>

      {/* App chips */}
      <div style={{ padding: '8px 14px 0', display: 'flex', gap: 6, flexWrap: 'wrap' }}>
        {['Figma', 'Notion', 'Miro'].map(app => (
          <span key={app} style={{
            fontSize: 11, padding: '3px 8px', borderRadius: 4,
            backgroundColor: N50, border: `0.5px solid ${N200}`,
            color: N500, fontFamily: FONT,
          }}>
            {app}
          </span>
        ))}
      </div>

      {/* See context link */}
      <div
        onClick={onSeeContext}
        style={{
          padding: '8px 14px 0', fontSize: 12, color: N400,
          cursor: 'pointer', fontFamily: FONT,
        }}
      >
        See context →
      </div>

      {/* Actions: Switch / Snooze / Dismiss */}
      <div style={{ padding: '10px 14px 0', display: 'flex', gap: 6 }}>
        <SwitchBtn onClick={onSwitch}>Switch</SwitchBtn>
        <GhostBtn onClick={onSnooze}>Snooze</GhostBtn>
        <GhostBtn onClick={onDismiss}>Dismiss</GhostBtn>
      </div>

      {/* Wrong prediction link */}
      <div
        onClick={onWrongPrediction}
        style={{
          padding: '8px 14px 12px', fontSize: 11, color: N400,
          cursor: 'pointer', fontFamily: FONT,
        }}
      >
        Wrong prediction?
      </div>
    </div>
  )
}

// ─── STATE 1 — Dismissed pill ─────────────────────────────────────────────────
function StateDismissed({ onReExpand }) {
  const [hov, setHov] = useState(false)
  return (
    <div
      onClick={onReExpand}
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      style={{
        display: 'inline-flex', alignItems: 'center', gap: 6,
        padding: '6px 12px', borderRadius: 100,
        backgroundColor: N0, border: `0.5px solid ${N200}`,
        boxShadow: '0 2px 8px rgba(0,0,0,0.08)',
        cursor: 'pointer',
        opacity: hov ? 0.75 : 1,
        transition: 'opacity 150ms cubic-bezier(0,0,0,1)',
        fontFamily: FONT,
      }}
    >
      <div style={{ width: 6, height: 6, borderRadius: '50%', backgroundColor: FLOW_PURPLE, flexShrink: 0 }} />
      <span style={{ fontSize: 12, color: N500, fontFamily: FONT, whiteSpace: 'nowrap' }}>
        Design Review · 2:00 PM
      </span>
    </div>
  )
}

// ─── STATE 2 — Recovery card ──────────────────────────────────────────────────
function StateRecovery({ onSwitch, onDismiss, onSeeContext }) {
  return (
    <div style={CARD_STYLE}>

      {/* Header: dot + "you dismissed this earlier" */}
      <div style={{
        padding: '10px 14px 9px',
        display: 'flex', alignItems: 'center', gap: 6,
        ...HEADER_DIVIDER,
      }}>
        <div style={{ width: 8, height: 8, borderRadius: '50%', backgroundColor: FLOW_PURPLE, flexShrink: 0 }} />
        <span style={{ fontSize: 11, color: N400, fontWeight: 400, fontFamily: FONT }}>
          you dismissed this earlier
        </span>
      </div>

      {/* Meeting + time — no chips, apps inline */}
      <div style={{ padding: '12px 14px 0' }}>
        <div style={{ fontSize: 15, fontWeight: 600, color: N800, fontFamily: FONT }}>
          Design Review
        </div>
        <div style={{ fontSize: 12, color: N500, fontFamily: FONT, marginTop: 3 }}>
          Starts in 5 min · Figma, Notion
        </div>
      </div>

      {/* See context link */}
      <div
        onClick={onSeeContext}
        style={{
          padding: '8px 14px 0', fontSize: 12, color: N400,
          cursor: 'pointer', fontFamily: FONT,
        }}
      >
        See context →
      </div>

      {/* Actions: Switch now + Dismiss only */}
      <div style={{ padding: '10px 14px 12px', display: 'flex', gap: 6 }}>
        <SwitchBtn onClick={onSwitch}>Switch now</SwitchBtn>
        <GhostBtn onClick={onDismiss}>Dismiss</GhostBtn>
      </div>
    </div>
  )
}

// ─── STATE 3 — Back-to-back (info only, no switch) ───────────────────────────
function StateBackToBack({ onGotIt }) {
  return (
    <div style={CARD_STYLE}>

      {/* Header: gray dot + "coming up" — no purple */}
      <div style={{
        padding: '10px 14px 9px',
        display: 'flex', alignItems: 'center', gap: 6,
        ...HEADER_DIVIDER,
      }}>
        <div style={{ width: 8, height: 8, borderRadius: '50%', backgroundColor: N400, flexShrink: 0 }} />
        <span style={{ fontSize: 11, color: N400, fontWeight: 400, fontFamily: FONT }}>
          coming up
        </span>
      </div>

      {/* Meeting + time */}
      <div style={{ padding: '12px 14px 0' }}>
        <div style={{ fontSize: 15, fontWeight: 600, color: N800, fontFamily: FONT }}>
          Client Sync
        </div>
        <div style={{ fontSize: 12, color: N500, fontFamily: FONT, marginTop: 3 }}>
          Starts in 4 min
        </div>
      </div>

      {/* Full-width ghost "Got it" — no Switch, no purple */}
      <div style={{ padding: '10px 14px 12px' }}>
        <GhostBtn onClick={onGotIt} style={{ width: '100%' }}>Got it</GhostBtn>
      </div>
    </div>
  )
}

// ─── STATE 4 — Wrong prediction ("Thanks, noted" — auto-dismisses after 1 s) ─
function StateWrongPrediction({ onComplete }) {
  useEffect(() => {
    const timer = setTimeout(() => onComplete?.(), 1000)
    return () => clearTimeout(timer)
  }, [onComplete])

  return (
    <div style={{
      display: 'inline-flex', alignItems: 'center', gap: 8,
      padding: '6px 14px', borderRadius: 100,
      backgroundColor: N0, border: `0.5px solid ${N200}`,
      boxShadow: '0 2px 8px rgba(0,0,0,0.08)',
      fontFamily: FONT,
    }}>
      <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
        <path d="M2 7l3.5 3.5L12 3.5" stroke={N400} strokeWidth="1.8"
          strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      <span style={{ fontSize: 12, color: N500, fontFamily: FONT }}>Thanks, noted</span>
    </div>
  )
}

// ─── STATE 5 — Cancelled ──────────────────────────────────────────────────────
function StateCancelled({ onDismiss }) {
  return (
    <div style={CARD_STYLE}>

      {/* Header: calendar-X icon + "meeting cancelled" — no purple */}
      <div style={{
        padding: '10px 14px 9px',
        display: 'flex', alignItems: 'center', gap: 8,
        ...HEADER_DIVIDER,
      }}>
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none"
          stroke={N400} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
          aria-hidden="true" style={{ flexShrink: 0 }}>
          <rect x="3" y="4" width="18" height="18" rx="2" />
          <path d="M16 2v4M8 2v4M3 10h18" />
          <path d="M9.5 16.5l5-5M14.5 16.5l-5-5" />
        </svg>
        <span style={{ fontSize: 11, color: N400, fontWeight: 400, fontFamily: FONT }}>
          meeting cancelled
        </span>
      </div>

      {/* Content — no purple anywhere */}
      <div style={{ padding: '12px 14px 0' }}>
        <div style={{ fontSize: 15, fontWeight: 600, color: N800, fontFamily: FONT }}>
          Design Review was cancelled
        </div>
        <div style={{ fontSize: 12, color: N400, fontFamily: FONT, marginTop: 3 }}>
          No action needed
        </div>
      </div>

      {/* Full-width ghost Dismiss */}
      <div style={{ padding: '10px 14px 12px' }}>
        <GhostBtn onClick={onDismiss} style={{ width: '100%' }}>Dismiss</GhostBtn>
      </div>
    </div>
  )
}

// ─── Main export ──────────────────────────────────────────────────────────────
export default function NotificationCard({
  cardState = 'base',
  onSwitch,
  onSnooze,
  onDismiss,
  onSeeContext,
  onWrongPrediction,
  onGotIt,
  onReExpand,
  onComplete,
}) {
  switch (cardState) {
    case 'base':
      return <StateBase
        onSwitch={onSwitch} onSnooze={onSnooze} onDismiss={onDismiss}
        onSeeContext={onSeeContext} onWrongPrediction={onWrongPrediction}
      />
    case 'dismissed':
      return <StateDismissed onReExpand={onReExpand} />
    case 'recovery':
      return <StateRecovery onSwitch={onSwitch} onDismiss={onDismiss} onSeeContext={onSeeContext} />
    case 'backToBack':
      return <StateBackToBack onGotIt={onGotIt} />
    case 'wrongPrediction':
      return <StateWrongPrediction onComplete={onComplete} />
    case 'cancelled':
      return <StateCancelled onDismiss={onDismiss} />
    default:
      return null
  }
}
