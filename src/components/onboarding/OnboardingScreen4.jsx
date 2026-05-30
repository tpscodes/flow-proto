import { Button } from '@fluentui/react-components'
import { CalendarRegular, FolderRegular } from '@fluentui/react-icons'
import './onboarding.css'
import flowLogo from '../../../flow-logo.png'

const FLOW_PURPLE        = '#6C5CF5'
const FLOW_PURPLE_LIGHT  = '#f0effe'
const FLOW_PURPLE_BORDER = '#c4bbfb'
const FLOW_PURPLE_TEXT   = '#4133A8'
const GREEN = '#107C10'
const N900  = '#141414'
const N500  = '#767676'
const N400  = '#8a8a8a'
const N150  = '#E8E8E8'
const N100  = '#EFEFEF'

/* ─── Pill ────────────────────────────────────────────────────── */
function Pill({ icon, label }) {
  return (
    <div style={{
      display: 'inline-flex', alignItems: 'center', gap: 6,
      borderRadius: 10000,
      border: `1px solid ${FLOW_PURPLE_BORDER}`,
      backgroundColor: '#ffffff',
      padding: '4px 10px',
      fontSize: 12, fontWeight: 500, color: FLOW_PURPLE_TEXT,
      boxShadow: '0 1px 2px rgba(0,0,0,0.03)',
    }}>
      {icon}
      <span>{label}</span>
    </div>
  )
}

export default function OnboardingScreen4({ contextName, selectedFolders, onFinish }) {
  const displayName = contextName.trim() || 'Your context'

  return (
    <div
      className="ob-screen4-bg"
      style={{
        flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center',
        overflow: 'auto', position: 'relative', padding: '32px 24px',
      }}
    >
      {/* Subtle decorative circles */}
      <div style={{ position: 'absolute', left: '9%', top: '22%', width: 64, height: 64, borderRadius: 10000, backgroundColor: 'rgba(255,255,255,0.3)', filter: 'blur(1px)', boxShadow: '0 0 24px rgba(108,92,245,0.12)', pointerEvents: 'none' }} />
      <div style={{ position: 'absolute', right: '10%', top: '25%', width: 48, height: 48, borderRadius: 10000, backgroundColor: 'rgba(255,255,255,0.25)', filter: 'blur(1px)', boxShadow: '0 0 22px rgba(108,92,245,0.12)', pointerEvents: 'none' }} />
      <div style={{ position: 'absolute', left: '8%', bottom: '18%', width: 56, height: 56, borderRadius: 10000, backgroundColor: 'rgba(255,255,255,0.2)', filter: 'blur(1px)', boxShadow: '0 0 24px rgba(108,92,245,0.10)', pointerEvents: 'none' }} />
      <div style={{ position: 'absolute', right: '8%', bottom: '20%', width: 208, height: 208, borderRadius: 18, border: '1px solid rgba(196,187,251,0.6)', backgroundColor: 'rgba(255,255,255,0.2)', filter: 'blur(1px)', transform: 'rotate(9deg)', boxShadow: '0 0 50px rgba(108,92,245,0.08)', pointerEvents: 'none' }} />

      {/* Centered card */}
      <div style={{
        position: 'relative', zIndex: 1,
        width: '100%', maxWidth: 520,
        display: 'flex', flexDirection: 'column', alignItems: 'center',
        textAlign: 'center',
      }}>
        {/* Logo with green check badge */}
        <div style={{ position: 'relative', display: 'inline-flex', marginBottom: 24 }}>
          {/* Glow */}
          <div style={{ position: 'absolute', inset: -8, borderRadius: 10000, backgroundColor: `${FLOW_PURPLE}18`, filter: 'blur(18px)', pointerEvents: 'none' }} />
          <img src={flowLogo} alt="Flow" style={{ position: 'relative', width: 64, height: 64, objectFit: 'contain' }} />
          {/* Green badge */}
          <div style={{
            position: 'absolute', bottom: -2, right: -2,
            width: 22, height: 22, borderRadius: 10000,
            backgroundColor: GREEN,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            boxShadow: '0 2px 8px rgba(16,124,16,0.35)',
          }}>
            <svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="white" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round">
              <path d="M5.5 12.5l4 4 9-10" />
            </svg>
          </div>
        </div>

        {/* Headline */}
        <h1 style={{
          fontSize: 36, fontWeight: 700, lineHeight: 1.2,
          color: N900, margin: '0 0 12px',
        }}>
          {displayName} is ready.
        </h1>

        {/* Subtext */}
        <p style={{
          fontSize: 15, lineHeight: 1.65, color: '#424242',
          maxWidth: 420, margin: '0 0 32px',
        }}>
          Flow is now learning your patterns. Your first prediction usually arrives within 3 days.
        </p>

        {/* Learning card */}
        <div style={{
          width: '100%', borderRadius: 10,
          border: `1px solid ${FLOW_PURPLE_BORDER}`,
          backgroundColor: FLOW_PURPLE_LIGHT,
          padding: '24px 28px', textAlign: 'left',
          boxShadow: '0 8px 24px rgba(108,92,245,0.10)',
          marginBottom: 32,
        }}>
          {/* Row 1: pulse dot + label */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 12 }}>
            <div style={{
              width: 8, height: 8, borderRadius: 10000,
              backgroundColor: FLOW_PURPLE,
              boxShadow: `0 0 0 3px ${FLOW_PURPLE}33`,
              flexShrink: 0,
            }} />
            <span style={{ fontSize: 15, fontWeight: 600, color: '#1f1f1f' }}>
              Flow is learning your patterns
            </span>
          </div>

          {/* Row 2: "seeing" label */}
          <div style={{ fontSize: 12, color: N500, marginBottom: 10 }}>
            Seeing only what you've shared:
          </div>

          {/* Pills row */}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 16 }}>
            <Pill icon={<CalendarRegular style={{ fontSize: 14 }} />} label="Calendar" />
            {selectedFolders.map(name => (
              <Pill
                key={name}
                icon={<FolderRegular style={{ fontSize: 14 }} />}
                label={name}
              />
            ))}
          </div>

          {/* Divider */}
          <div style={{ height: 1, backgroundColor: N150, margin: '0 0 14px' }} />

          {/* Progress label */}
          <div style={{ fontSize: 12, color: N500, marginBottom: 8 }}>
            Day 1 of 3 — building confidence
          </div>

          {/* Progress bar */}
          <div style={{ height: 8, borderRadius: 10000, backgroundColor: N100 }}>
            <div style={{ height: 8, width: '33%', borderRadius: 10000, backgroundColor: FLOW_PURPLE }} />
          </div>

          {/* Privacy link */}
          <button
            type="button"
            style={{
              marginTop: 14, background: 'none', border: 'none', padding: 0,
              fontSize: 12, fontWeight: 500, color: FLOW_PURPLE, cursor: 'pointer',
            }}
            onMouseOver={e => e.currentTarget.style.color = '#513de3'}
            onMouseOut={e => e.currentTarget.style.color = FLOW_PURPLE}
          >
            What does Flow see? →
          </button>
        </div>

        {/* Open Flow CTA */}
        <Button
          appearance="primary"
          onClick={onFinish}
          style={{
            backgroundColor: FLOW_PURPLE,
            borderColor: FLOW_PURPLE,
            height: 48, minWidth: 240, padding: '0 40px',
            borderRadius: 4, fontSize: 15, fontWeight: 600,
            boxShadow: '0 8px 20px rgba(108,92,245,0.25)',
            marginBottom: 12,
          }}
        >
          Open Flow →
        </Button>

        {/* Note */}
        <div style={{ fontSize: 11, color: N400, lineHeight: 1.5, textAlign: 'center' }}>
          You can always come back to set up<br />more contexts later.
        </div>
      </div>
    </div>
  )
}
