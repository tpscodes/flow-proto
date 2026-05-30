import { Button } from '@fluentui/react-components'
import { ShieldCheckmarkRegular } from '@fluentui/react-icons'
import illustration from '../../../flow-illustration.png.png'
import flowLogo from '../../../flow-logo.png'

const FLOW_PURPLE = '#6C5CF5'
const N900 = '#141414'
const N500 = '#767676'

export default function OnboardingScreen1({ onNext }) {
  return (
    <div style={{ flex: 1, display: 'flex', overflow: 'hidden' }}>

      {/* ── Left column ── */}
      <div style={{
        width: '45%', flexShrink: 0,
        display: 'flex', alignItems: 'center',
        padding: '48px 64px',
        overflowY: 'auto',
      }}>
        <div style={{ maxWidth: 520 }}>

          {/* Flow logo mark */}
          <img src={flowLogo} alt="Flow" style={{ display: 'block', width: 40, height: 40, objectFit: 'contain', marginBottom: 28 }} />

          {/* Eyebrow */}
          <div style={{
            fontSize: 11, fontWeight: 600,
            letterSpacing: '0.1em', textTransform: 'uppercase',
            color: FLOW_PURPLE, marginBottom: 16,
          }}>
            Welcome to Flow
          </div>

          {/* Headline */}
          <h1 style={{
            fontSize: 32, fontWeight: 700, lineHeight: 1.2,
            color: N900, margin: '0 0 16px',
          }}>
            Windows that knows<br />what you need next.
          </h1>

          {/* Body */}
          <p style={{
            fontSize: 14, lineHeight: 1.65, color: '#424242',
            maxWidth: 500, margin: '0 0 28px',
          }}>
            Flow learns your work patterns and prepares your workspace before you
            think to ask. Everything happens on your device — nothing is sent anywhere.
          </p>

          {/* Trust card — blue tint */}
          <div style={{
            display: 'flex', alignItems: 'flex-start', gap: 12,
            borderRadius: 8, border: '1px solid #c2d9f8',
            backgroundColor: '#e8f4ff',
            padding: '14px 16px',
            marginBottom: 36,
          }}>
            <ShieldCheckmarkRegular
              style={{ fontSize: 20, color: '#0067c0', flexShrink: 0, marginTop: 1 }}
            />
            <p style={{ fontSize: 13, lineHeight: 1.6, color: '#1f1f1f', margin: 0 }}>
              Flow only sees what you choose to share.{' '}
              <span style={{ fontWeight: 600 }}>Nothing is uploaded to the cloud. Ever.</span>
            </p>
          </div>

          {/* CTA */}
          <Button
            appearance="primary"
            onClick={onNext}
            style={{
              backgroundColor: FLOW_PURPLE,
              borderColor: FLOW_PURPLE,
              height: 40,
              padding: '0 28px',
              borderRadius: 4,
              fontSize: 14,
              fontWeight: 600,
              boxShadow: '0 6px 18px rgba(108,92,245,0.22)',
            }}
          >
            Get started →
          </Button>
        </div>
      </div>

      {/* ── Right column — full-bleed illustration ── */}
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
