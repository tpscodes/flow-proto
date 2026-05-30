import { useState } from 'react'
import { Button } from '@fluentui/react-components'
import flowLogo from '../../flow-logo.png'

const blue  = '#0067c0'
const gray  = '#8a8a8a'
const orange = '#e65100'
const red   = '#d32f2f'

/* ─── Section label ───────────────────────────────────────────── */
function SectionLabel({ children, style = {} }) {
  return (
    <div style={{
      fontSize: 11, fontWeight: 600,
      textTransform: 'uppercase', letterSpacing: '0.5px',
      color: '#707070', ...style,
    }}>
      {children}
    </div>
  )
}

/* ─── Card ────────────────────────────────────────────────────── */
function Card({ children, style = {} }) {
  return (
    <div style={{
      borderRadius: 8, border: '1px solid #e5e5e5',
      backgroundColor: 'white', padding: 20,
      boxShadow: '0 2px 3px rgba(0,0,0,0.06)', ...style,
    }}>
      {children}
    </div>
  )
}

/* ─── Divider ─────────────────────────────────────────────────── */
function Divider() {
  return <div style={{ height: 1, backgroundColor: '#f0f0f0', margin: '16px 0' }} />
}

/* ─── Toggle ──────────────────────────────────────────────────── */
function Toggle({ on, onClick, locked = false }) {
  return (
    <div
      onClick={locked ? undefined : onClick}
      style={{
        position: 'relative', width: 44, height: 24, borderRadius: 12,
        backgroundColor: on ? blue : '#d9d9d9',
        flexShrink: 0, cursor: locked ? 'not-allowed' : 'pointer',
        opacity: locked ? 0.6 : 1,
        boxShadow: 'inset 0 0 0 1px rgba(0,0,0,0.06)',
        transition: 'background-color 150ms',
      }}
    >
      <div style={{
        position: 'absolute',
        top: 2,
        left: on ? 'calc(100% - 22px)' : 2,
        width: 20, height: 20, borderRadius: '50%',
        backgroundColor: 'white',
        boxShadow: '0 1px 3px rgba(0,0,0,0.22)',
        transition: 'left 150ms',
      }} />
    </div>
  )
}

/* ─── Slider (custom — Fluent v9 has no native Slider) ─────────── */
function Slider({ value, min, max, step = 1, onChange, formatLabel, minLabel, maxLabel }) {
  const pct = ((value - min) / (max - min)) * 100

  return (
    <div style={{ paddingTop: 12 }}>
      {/* Value pill */}
      <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 10 }}>
        <div style={{
          borderRadius: 20, backgroundColor: '#e8f4ff',
          padding: '4px 12px', fontSize: 11, fontWeight: 600, color: blue,
        }}>
          {formatLabel(value)}
        </div>
      </div>

      {/* Track + thumb */}
      <div style={{ position: 'relative', height: 24 }}>
        {/* bg track */}
        <div style={{
          position: 'absolute', left: 0, right: 0,
          top: '50%', transform: 'translateY(-50%)',
          height: 6, borderRadius: 3, backgroundColor: '#e0e0e0',
          pointerEvents: 'none',
        }} />
        {/* filled track */}
        <div style={{
          position: 'absolute', left: 0,
          top: '50%', transform: 'translateY(-50%)',
          width: `${pct}%`, height: 6, borderRadius: 3, backgroundColor: blue,
          pointerEvents: 'none',
        }} />
        {/* thumb */}
        <div style={{
          position: 'absolute',
          top: '50%', left: `${pct}%`,
          transform: 'translate(-50%, -50%)',
          width: 16, height: 16, borderRadius: '50%',
          border: `2px solid ${blue}`, backgroundColor: 'white',
          boxShadow: '0 0 0 3px rgba(0,103,192,0.14)',
          pointerEvents: 'none',
        }} />
        {/* Actual range input — transparent, handles all interaction */}
        <input
          type="range"
          min={min} max={max} step={step} value={value}
          onChange={e => onChange(Number(e.target.value))}
          style={{
            position: 'absolute', inset: 0,
            width: '100%', height: '100%',
            opacity: 0, cursor: 'pointer', margin: 0,
          }}
        />
      </div>

      {/* Min / max labels */}
      <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 8, fontSize: 11, color: gray }}>
        <span>{minLabel}</span>
        <span>{maxLabel}</span>
      </div>
    </div>
  )
}

/* ─── Badge ───────────────────────────────────────────────────── */
function Badge({ children, tone = 'blue' }) {
  const styles = {
    blue:   { backgroundColor: '#e8f4ff', color: blue },
    orange: { backgroundColor: '#fff3e0', color: orange },
  }
  const s = styles[tone] ?? styles.blue
  return (
    <span style={{
      display: 'inline-flex', alignItems: 'center',
      borderRadius: 4, padding: '2px 8px',
      fontSize: 11, fontWeight: 600,
      backgroundColor: s.backgroundColor, color: s.color,
    }}>
      {children}
    </span>
  )
}

/* ─── Action row (Quick Actions card) ────────────────────────── */
function ActionRow({ icon, title, subtitle, action, actionColor }) {
  return (
    <div style={{
      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      minHeight: 52, borderBottom: '1px solid #f0f0f0',
      paddingTop: 8, paddingBottom: 8,
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        <div style={{ color: blue, flexShrink: 0 }}>{icon}</div>
        <div>
          <div style={{ fontSize: 14, color: '#1f1f1f' }}>{title}</div>
          <div style={{ fontSize: 11, color: gray, marginTop: 1 }}>{subtitle}</div>
        </div>
      </div>
      <Button
        appearance="subtle"
        style={{ fontSize: 12, fontWeight: 600, color: actionColor, flexShrink: 0 }}
      >
        {action}
      </Button>
    </div>
  )
}

/* ─── Settings content ────────────────────────────────────────── */
export function SettingsContent() {
  /* sliders */
  const [timing, setTiming]   = useState(12)  // 5–30 min
  const [conf,   setConf]     = useState(70)  // 50–95 %

  /* snooze dropdown */
  const [snooze, setSnooze]   = useState('15')

  /* toggles */
  const [dnd,     setDnd]     = useState(true)
  const [startup, setStartup] = useState(true)

  /* auto-switch is locked — 7 of 10 confirmations done */
  const autoConfirmed = 7
  const autoTotal     = 10
  const autoLeft      = autoTotal - autoConfirmed
  const autoPct       = (autoConfirmed / autoTotal) * 100

  return (
    <div style={{ flex: 1, overflow: 'auto', backgroundColor: '#f4f3f8', padding: '28px 40px' }}>

      {/* Two-column grid */}
      <div style={{ display: 'grid', gridTemplateColumns: '1.55fr 1fr', gap: 24 }}>

        {/* ── Left column ── */}
        <div>
          <SectionLabel>Prediction Behavior</SectionLabel>

          <Card style={{ marginTop: 16 }}>

            {/* Prediction Timing */}
            <div>
              <div style={{ fontSize: 14, fontWeight: 600, color: '#1f1f1f' }}>Prediction Timing</div>
              <div style={{ marginTop: 4, fontSize: 12, color: gray }}>
                How early Flow shows the prediction card before a context switch
              </div>
              <Slider
                value={timing} min={5} max={30} step={1}
                onChange={setTiming}
                formatLabel={v => `${v} min`}
                minLabel="5 min" maxLabel="30 min"
              />
            </div>

            <Divider />

            {/* Confidence Threshold */}
            <div>
              <div style={{ fontSize: 14, fontWeight: 600, color: '#1f1f1f' }}>Confidence Threshold</div>
              <div style={{ marginTop: 4, fontSize: 12, color: gray }}>
                Minimum confidence before Flow shows a prediction
              </div>
              <Slider
                value={conf} min={50} max={95} step={5}
                onChange={setConf}
                formatLabel={v => `${v}%`}
                minLabel="50%" maxLabel="95%"
              />
            </div>

            <Divider />

            {/* Snooze Duration */}
            <div>
              <div style={{ fontSize: 14, fontWeight: 600, color: '#1f1f1f' }}>Snooze Duration</div>
              <div style={{ marginTop: 4, fontSize: 12, color: gray }}>
                How long Flow waits before showing the same prediction again
              </div>
              <div style={{ marginTop: 12, display: 'flex', justifyContent: 'flex-end' }}>
                <select
                  value={snooze}
                  onChange={e => setSnooze(e.target.value)}
                  style={{
                    width: 160, height: 32,
                    border: '1px solid #d1d1d1', borderRadius: 4,
                    backgroundColor: 'white', padding: '0 10px',
                    fontSize: 13, color: '#1f1f1f',
                    boxShadow: '0 1px 1px rgba(0,0,0,0.04)',
                    cursor: 'pointer', outline: 'none',
                    appearance: 'none',
                    backgroundImage: "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='10' height='6'%3E%3Cpath d='M0 0l5 6 5-6z' fill='%23707070'/%3E%3C/svg%3E\")",
                    backgroundRepeat: 'no-repeat', backgroundPosition: 'right 10px center',
                    paddingRight: 28,
                  }}
                >
                  <option value="5">5 minutes</option>
                  <option value="10">10 minutes</option>
                  <option value="15">15 minutes</option>
                  <option value="30">30 minutes</option>
                  <option value="60">1 hour</option>
                </select>
              </div>
            </div>

            <Divider />

            {/* Auto-Switch */}
            <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 16 }}>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontSize: 14, fontWeight: 600, color: '#1f1f1f' }}>Auto-Switch</div>
                <div style={{ marginTop: 4, fontSize: 12, color: gray, lineHeight: 1.45 }}>
                  Flow switches automatically without asking. Unlocks after {autoTotal} confirmed predictions.
                </div>
                <div style={{ marginTop: 10 }}>
                  <Badge tone="orange">{autoConfirmed}/{autoTotal} predictions confirmed</Badge>
                </div>
                {/* Progress bar — 6px tall */}
                <div style={{ marginTop: 10, height: 6, borderRadius: 3, backgroundColor: '#f2dfc2' }}>
                  <div style={{ height: 6, width: `${autoPct}%`, borderRadius: 3, backgroundColor: '#ff9800' }} />
                </div>
                <div style={{ marginTop: 6, fontSize: 11, color: '#a07030' }}>
                  {autoLeft} more confirmation{autoLeft !== 1 ? 's' : ''} needed
                </div>
              </div>

              {/* Locked toggle */}
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, paddingTop: 2, flexShrink: 0 }}>
                <Toggle on={false} locked />
                <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke={gray} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0 }}>
                  <path d="M7 11V8a5 5 0 0 1 10 0v3" />
                  <rect x="5" y="11" width="14" height="10" rx="2" />
                </svg>
              </div>
            </div>

          </Card>

          {/* System section */}
          <SectionLabel style={{ marginTop: 28 }}>System</SectionLabel>

          <Card style={{ marginTop: 16 }}>

            {/* Quiet Hours */}
            <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 16 }}>
              <div>
                <div style={{ fontSize: 14, fontWeight: 600, color: '#1f1f1f' }}>Quiet Hours</div>
                <div style={{ marginTop: 4, fontSize: 12, color: gray }}>
                  Flow won't show predictions during these hours
                </div>
              </div>
              <div style={{ display: 'flex', alignItems: 'flex-end', gap: 12, flexShrink: 0 }}>
                <div>
                  <div style={{ fontSize: 11, color: gray, marginBottom: 4 }}>From</div>
                  <div style={{
                    width: 96, height: 32, display: 'flex', alignItems: 'center', justifyContent: 'center',
                    borderRadius: 4, border: '1px solid #d1d1d1', backgroundColor: 'white',
                    fontSize: 13, color: '#1f1f1f',
                  }}>
                    9:00 PM
                  </div>
                </div>
                <div>
                  <div style={{ fontSize: 11, color: gray, marginBottom: 4 }}>To</div>
                  <div style={{
                    width: 96, height: 32, display: 'flex', alignItems: 'center', justifyContent: 'center',
                    borderRadius: 4, border: '1px solid #d1d1d1', backgroundColor: 'white',
                    fontSize: 13, color: '#1f1f1f',
                  }}>
                    8:00 AM
                  </div>
                </div>
              </div>
            </div>

            <Divider />

            {/* Do Not Disturb Sync */}
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 16 }}>
              <div>
                <div style={{ fontSize: 14, fontWeight: 600, color: '#1f1f1f' }}>Do Not Disturb Sync</div>
                <div style={{ marginTop: 4, fontSize: 12, color: gray }}>
                  Pause Flow when Windows Focus Assist is active
                </div>
              </div>
              <Toggle on={dnd} onClick={() => setDnd(d => !d)} />
            </div>

            <Divider />

            {/* Run on Startup */}
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 16 }}>
              <div>
                <div style={{ fontSize: 14, fontWeight: 600, color: '#1f1f1f' }}>Run on Startup</div>
                <div style={{ marginTop: 4, fontSize: 12, color: gray }}>
                  Launch Flow when Windows starts
                </div>
              </div>
              <Toggle on={startup} onClick={() => setStartup(s => !s)} />
            </div>

            <Divider />

            {/* AI Processing */}
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 16 }}>
              <div>
                <div style={{ fontSize: 14, fontWeight: 600, color: '#1f1f1f' }}>AI Processing</div>
                <div style={{ marginTop: 4, fontSize: 12, color: gray }}>
                  All AI runs locally on your device NPU
                </div>
              </div>
              <Badge tone="blue">Local only</Badge>
            </div>

          </Card>
        </div>

        {/* ── Right column ── */}
        <div>
          <SectionLabel>About Flow</SectionLabel>

          <Card style={{ marginTop: 16 }}>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' }}>
              {/* Logo */}
              <img src={flowLogo} alt="Flow" style={{ width: 48, height: 48, objectFit: 'contain' }} />

              <div style={{ marginTop: 14, fontSize: 20, fontWeight: 600, color: '#1f1f1f' }}>Flow</div>
              <div style={{ marginTop: 6, fontSize: 12, color: gray }}>
                Version 1.0.0 — Windows 11 AI Workspace Intelligence
              </div>

              <div style={{ width: '100%', height: 1, backgroundColor: '#f0f0f0', margin: '16px 0' }} />

              <div style={{ fontSize: 11, color: gray }}>Built on Microsoft Fluent 2 Design System</div>
              <div style={{ marginTop: 4, fontSize: 11, color: gray }}>Running on: Phi Silica (local NPU)</div>

              <div style={{ marginTop: 20, display: 'flex', alignItems: 'center', gap: 10 }}>
                <Button appearance="outline" style={{ color: blue, borderColor: blue }}>
                  Check for updates
                </Button>
                <Button appearance="subtle" style={{ color: blue }}>
                  View release notes
                </Button>
              </div>
            </div>
          </Card>

          <SectionLabel style={{ marginTop: 28 }}>Quick Actions</SectionLabel>

          <Card style={{ marginTop: 16, padding: '4px 20px' }}>
            <ActionRow
              icon={
                <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 3v12" /><path d="M7 10l5 5 5-5" /><path d="M4 19h16" />
                </svg>
              }
              title="Export my data"
              subtitle="Download all Flow data as JSON"
              action="Export →"
              actionColor={blue}
            />
            <ActionRow
              icon={
                <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 4a8 8 0 1 1-5.7 13.7" /><path d="M4.5 17.5V13h4.5" />
                </svg>
              }
              title="Reset learning data"
              subtitle="Clear all learned patterns"
              action="Reset →"
              actionColor={orange}
            />
            <ActionRow
              icon={
                <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M4 7h16" />
                  <path d="M9 7V5a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2" />
                  <path d="M7 7l1 14h8l1-14" />
                  <path d="M10 11v6M14 11v6" />
                </svg>
              }
              title="Delete all Flow data"
              subtitle="Permanently remove everything"
              action="Delete →"
              actionColor={red}
            />
            <ActionRow
              icon={
                <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="9" />
                  <path d="M12 17v-1" />
                  <path d="M12 13.5a2.5 2.5 0 1 0-2.5-2.5" />
                </svg>
              }
              title="Help & Documentation"
              subtitle="Learn how Flow works"
              action="Open →"
              actionColor={blue}
            />
          </Card>
        </div>

      </div>
    </div>
  )
}

/* ─── Default export (standalone) ────────────────────────────── */
export default function Settings() {
  return <SettingsContent />
}
