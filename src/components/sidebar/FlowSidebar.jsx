import { useState, useEffect } from 'react'
import ActiveContextCard from './ActiveContextCard.jsx'
import CollapsedContextCard from './CollapsedContextCard.jsx'
import './sidebar.css'

const FLOW_PURPLE       = '#6C5CF5'
const FLOW_PURPLE_MUTED = '#9B8FE8'
const MS_BLUE           = '#0067C0'
const N0   = '#FFFFFF'
const N50  = '#F5F5F5'
const N100 = '#EFEFEF'
const N150 = '#E8E8E8'
const N200 = '#DEDEDE'
const N400 = '#A0A0A0'
const N800 = '#242424'
const FONT = '"Segoe UI Variable", "Segoe UI", system-ui, sans-serif'

const GAP_TOP    = 72
const GAP_BOTTOM = 76
const GAP_RIGHT  = 16

export default function FlowSidebar({
  isOpen,
  onClose,
  activeCardState = 'active',
  expandedContext,
  onExpandContext,
  onSwitch,
  onLater,
  onNotNow,
  onAddToExisting,
  onCreateNew,
  onConnectOutlook,
  onAddFolder,
}) {
  const [searchFocused, setSearchFocused] = useState(false)
  const [footerHov,     setFooterHov]     = useState(false)

  /* Escape key */
  useEffect(() => {
    function onKey(e) { if (e.key === 'Escape') onClose() }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])

  return (
    <>
      {/* ── Dim overlay ── */}
      <div
        onClick={onClose}
        style={{
          position: 'fixed', inset: 0, zIndex: 999,
          backgroundColor: 'rgba(0,0,0,0.08)',
          opacity: isOpen ? 1 : 0,
          pointerEvents: isOpen ? 'auto' : 'none',
          transition: 'opacity 300ms cubic-bezier(0,0,0,1)',
        }}
      />

      {/* ── Floating panel — slides in from right ── */}
      <div
        className="flow-sidebar-panel"
        style={{
          position: 'fixed',
          top:    GAP_TOP,
          bottom: GAP_BOTTOM,
          right:  GAP_RIGHT,
          width:  340,
          zIndex: 1000,
          backgroundColor: 'rgba(255,255,255,0.88)',
          backdropFilter: 'blur(28px) saturate(180%)',
          WebkitBackdropFilter: 'blur(28px) saturate(180%)',
          border: `1px solid ${N150}`,
          borderRadius: 8,
          boxShadow: '0 14px 28px rgba(0,0,0,.24), 0 0 8px rgba(0,0,0,.2)',
          display: 'flex', flexDirection: 'column',
          fontFamily: FONT,
          overflow: 'hidden',
          transform: isOpen
            ? 'translateX(0)'
            : `translateX(calc(100% + ${GAP_RIGHT + 2}px))`,
          opacity: isOpen ? 1 : 0,
          transition: isOpen
            ? 'transform 300ms cubic-bezier(0,0,0,1), opacity 220ms cubic-bezier(0,0,0,1)'
            : 'transform 200ms cubic-bezier(1,0,1,1), opacity 160ms cubic-bezier(1,0,1,1)',
        }}
      >

        {/* ── SECTION 1: Header ── */}
        <div style={{
          height: 52, flexShrink: 0,
          display: 'flex', alignItems: 'center',
          padding: '0 12px',
          borderBottom: `1px solid ${N100}`,
        }}>
          <img
            src="/flow-icon.png"
            alt="Flow"
            draggable={false}
            style={{ width: 24, height: 24, objectFit: 'contain', flexShrink: 0 }}
          />
          <span style={{ fontSize: 15, fontWeight: 600, color: N800, marginLeft: 8, letterSpacing: '-0.01em' }}>
            Flow
          </span>
          <button
            onClick={onClose}
            style={{
              marginLeft: 'auto', background: 'none', border: 'none',
              width: 28, height: 28, borderRadius: 6,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: 18, color: N400, cursor: 'pointer',
              transition: 'background-color 120ms, color 120ms',
            }}
            onMouseOver={e => { e.currentTarget.style.backgroundColor = N100; e.currentTarget.style.color = N800 }}
            onMouseOut={e =>  { e.currentTarget.style.backgroundColor = 'transparent'; e.currentTarget.style.color = N400 }}
            aria-label="Close panel"
          >×</button>
        </div>

        {/* ── SECTION 2: Search bar ── */}
        <div style={{ padding: '10px 12px', flexShrink: 0 }}>
          <div style={{ position: 'relative' }}>
            <div style={{ position: 'absolute', left: 10, top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none' }}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke={N400} strokeWidth="2" strokeLinecap="round">
                <circle cx="11" cy="11" r="8" /><path d="m21 21-4.35-4.35" />
              </svg>
            </div>
            <input
              type="text"
              placeholder="Search across all contexts..."
              onFocus={() => setSearchFocused(true)}
              onBlur={() => setSearchFocused(false)}
              style={{
                width: '100%', boxSizing: 'border-box',
                height: 34, borderRadius: 8,
                border: `1px solid ${N200}`,
                backgroundColor: searchFocused ? N0 : N50,
                boxShadow: searchFocused ? `inset 0 -2px 0 0 ${MS_BLUE}` : 'none',
                padding: '0 12px 0 34px',
                fontSize: 13, color: N800, fontFamily: FONT, outline: 'none',
                transition: 'box-shadow 150ms cubic-bezier(0,0,0,1), background-color 150ms cubic-bezier(0,0,0,1)',
              }}
            />
          </div>
        </div>

        {/* ── SECTION 3: Scrollable content ── */}
        <div
          className="flow-sidebar-scroll"
          style={{ flex: 1, overflowY: 'auto', padding: '4px 12px 0', minHeight: 0 }}
        >
          <div style={{
            fontSize: 11, fontWeight: 600,
            letterSpacing: '0.01em', color: N400, marginBottom: 10, fontFamily: FONT,
          }}>
            Your contexts
          </div>

          {/* Active context card — always shows the real active context */}
          <div style={{ marginBottom: 8 }}>
            <ActiveContextCard
              cardState={activeCardState}
              onSwitch={onSwitch}
              onLater={onLater}
              onNotNow={onNotNow}
              onAddToExisting={onAddToExisting}
              onCreateNew={onCreateNew}
              onConnectOutlook={onConnectOutlook}
              onAddFolder={onAddFolder}
            />
          </div>

          {/* Collapsed context cards — isExpanded driven by expandedContext (single source of truth).
               Expanding one automatically collapses the other since only one value can match at a time. */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8, paddingBottom: 14 }}>
            <CollapsedContextCard
              name="University"
              dotColor={FLOW_PURPLE_MUTED}
              lastUsed="Last used 1 hr ago"
              appIcons={['vscode', 'notion', 'teams']}
              isExpanded={expandedContext === 'university'}
              onExpand={() => onExpandContext?.('university')}
              onCollapse={() => onExpandContext?.(null)}
              onSwitch={onSwitch}
            />
            <CollapsedContextCard
              name="Personal"
              dotColor="#107C10"
              lastUsed="Last used 3 hr ago"
              appIcons={['spotify', 'onedrive', 'notion']}
              isExpanded={expandedContext === 'personal'}
              onExpand={() => onExpandContext?.('personal')}
              onCollapse={() => onExpandContext?.(null)}
              onSwitch={onSwitch}
            />
          </div>
        </div>

        {/* ── SECTION 4: Footer ── */}
        <div style={{ borderTop: `1px solid ${N100}`, padding: '12px 16px', textAlign: 'center', flexShrink: 0 }}>
          <span
            onClick={onClose}
            onMouseEnter={() => setFooterHov(true)}
            onMouseLeave={() => setFooterHov(false)}
            style={{
              fontSize: 13, fontWeight: 500, color: MS_BLUE,
              cursor: 'pointer', textDecoration: footerHov ? 'underline' : 'none', fontFamily: FONT,
            }}
          >
            Open Flow →
          </span>
        </div>

      </div>
    </>
  )
}
