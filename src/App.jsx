import { useState, useEffect, useRef } from 'react'
import { ChevronLeftRegular, ChevronRightRegular } from '@fluentui/react-icons'
import flowLogo from '../flow-logo.png'
import flowIcon from '../flow-logo.png'

const imgWeatherCloud = 'https://www.figma.com/api/mcp/asset/45b4666b-d2fa-4872-8811-f8f222a415a6'
const imgDegreeCircle = 'https://www.figma.com/api/mcp/asset/650ecc4f-8e1c-48ba-b1ce-450f8b8d9ef7'
const imgWindows    = 'https://www.figma.com/api/mcp/asset/4866daa2-73e5-4729-b8f2-d97901651389'
const imgSearch     = 'https://www.figma.com/api/mcp/asset/b6cb1575-ef6c-4235-9f49-ae3ecc86b0e3'
const imgChat       = 'https://www.figma.com/api/mcp/asset/4d2bc281-8d7f-49a0-96eb-16505fabfee6'
const imgExplorer   = 'https://www.figma.com/api/mcp/asset/9c302027-2db6-43bd-90d5-92d0db0fd9ca'
const imgEdge       = 'https://www.figma.com/api/mcp/asset/9479c386-a5f1-4e67-9e53-7cc62fea7d62'
const imgOverflow   = 'https://www.figma.com/api/mcp/asset/bc5d848e-e0c0-4ef5-a2e3-2c2de5b7e2cf'

import Onboarding     from './scenarios/Onboarding.jsx'
import OnboardingFlow from './components/onboarding/OnboardingFlow.jsx'
import FlowSidebar        from './components/sidebar/FlowSidebar.jsx'
import NotificationCard  from './components/NotificationCard/NotificationCard.jsx'
import './components/sidebar/sidebar.css'
import Dashboard  from './scenarios/Dashboard.jsx'
import Scenario1  from './scenarios/Scenario1.jsx'
import Scenario2  from './scenarios/Scenario2.jsx'
import Scenario3  from './scenarios/Scenario3.jsx'
import Scenario4  from './scenarios/Scenario4.jsx'
import Scenario5  from './scenarios/Scenario5.jsx'
import Scenario6  from './scenarios/Scenario6.jsx'
import Scenario7  from './scenarios/Scenario7.jsx'
import Scenario8  from './scenarios/Scenario8.jsx'
import Scenario9  from './scenarios/Scenario9.jsx'
import Scenario10 from './scenarios/Scenario10.jsx'
import Scenario11 from './scenarios/Scenario11.jsx'
import Scenario12 from './scenarios/Scenario12.jsx'

const PURPLE = '#6C5CF5'

/* ─── Scene model — all sidebar + notification card state in one place ── */
const SCENES = {
  desktop:                    { sidebarOpen: false, cardState: null               },
  desktopCard:                { sidebarOpen: false, cardState: 'base'             },
  desktopCardWithSidebar:     { sidebarOpen: true,  cardState: 'base'             },
  desktopDismissed:           { sidebarOpen: false, cardState: 'dismissed'        },
  desktopRecovery:            { sidebarOpen: false, cardState: 'recovery'         },
  desktopRecoveryWithSidebar: { sidebarOpen: true,  cardState: 'recovery'         },
  desktopBackToBack:          { sidebarOpen: false, cardState: 'backToBack'       },
  desktopWrongPrediction:     { sidebarOpen: false, cardState: 'wrongPrediction'  },
  desktopCancelled:           { sidebarOpen: false, cardState: 'cancelled'        },
  desktopWithSidebar:         { sidebarOpen: true,  cardState: null               },
}

/* Initial scene per scenario index.
   ALL start at 'desktop' — the Flow app window and the desktop overlays
   (side panel, notification card) are completely independent systems.
   Overlays are only triggered by desktop icon interactions, never by
   scenario navigation. */
/* Which Dashboard tab each scenario index opens.
   Scenarios only control what the Flow app shows — never overlays. */
/* Title-based scene lookup — matched by partial title string, not index.
   Stays correct even if SCENARIOS array order changes. */
const TITLE_TO_SCENE = {
  'Dashboard':         { tab: 'overview',  scene: 'desktop'              },
  'Day One':           { tab: 'overview',  scene: 'desktopWithSidebar'   },
  'Notification Card': { tab: 'overview',  scene: 'desktopCard'          },
  'Dismiss':           { tab: 'overview',  scene: 'desktopCard'          },
  'Sidebar':           { tab: 'overview',  scene: 'desktopWithSidebar'   },
  'Back-to-Back':      { tab: 'overview',  scene: 'desktopBackToBack'    },
  'Meeting Cancelled': { tab: 'overview',  scene: 'desktopCancelled'     },
  'User Edits':        { tab: 'overview',  scene: 'desktopWithSidebar',  sidebarState: 'outlookPrediction' },
  'Wrong Prediction':  { tab: 'overview',  scene: 'desktopCard'          },
  'See Context':       { tab: 'overview',  scene: 'desktopCard'          },
  'Privacy':           { tab: 'privacy',   scene: 'desktop',  restoreWindow: true },
  'Contexts':          { tab: 'contexts',  scene: 'desktop'              },
  'Settings':          { tab: 'settings',  scene: 'desktop'              },
}

const SCENARIOS = [
  { num: 1,  title: 'Dashboard',             Component: Dashboard  },
  { num: 2,  title: 'Day One — Sidebar',     Component: Scenario2  },
  { num: 3,  title: 'Dismiss + Recovery',    Component: Scenario3  },
  { num: 4,  title: 'Back-to-Back Meetings', Component: Scenario5  },
  { num: 5,  title: 'Meeting Cancelled',     Component: Scenario6  },
  { num: 6,  title: 'User Edits Prediction', Component: Scenario7  },
  { num: 7,  title: 'Privacy Panel',         Component: Scenario8  },
  { num: 8,  title: 'PowerPoint Suggestion', Component: Scenario9  },
  { num: 9,  title: 'Outlook Email Draft',   Component: Scenario10 },
  { num: 10, title: 'Word Structure Help',   Component: Scenario11 },
  { num: 11, title: 'File Retrieval',        Component: Scenario12 },
]

/* ─── Window caption button (Windows 11 style) ────────────────── */
function CaptionBtn({ type, onClick }) {
  const [hov, setHov] = useState(false)
  const isDanger = type === 'close'

  const icon = {
    minimize: (
      <svg width="10" height="1" viewBox="0 0 10 1">
        <rect width="10" height="1" fill="currentColor" />
      </svg>
    ),
    maximize: (
      <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
        <rect x="0.5" y="0.5" width="9" height="9" stroke="currentColor" />
      </svg>
    ),
    restore: (
      <svg width="11" height="11" viewBox="0 0 11 11" fill="none">
        <rect x="3" y="0" width="8" height="8" stroke="currentColor" strokeWidth="1" />
        <rect x="0" y="3" width="8" height="8" fill="white" stroke="currentColor" strokeWidth="1" />
      </svg>
    ),
    close: (
      <svg width="10" height="10" viewBox="0 0 10 10">
        <path d="M0 0L10 10M10 0L0 10" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
      </svg>
    ),
  }[type]

  return (
    <div
      onClick={onClick}
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      style={{
        width: 46, height: 32,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        backgroundColor: hov ? (isDanger ? '#c42b1c' : 'rgba(0,0,0,0.08)') : 'transparent',
        color: hov && isDanger ? '#ffffff' : '#1f1f1f',
        cursor: 'default',
        transition: 'background-color 80ms',
        userSelect: 'none',
        flexShrink: 0,
      }}
    >
      {icon}
    </div>
  )
}

/* ─── Floating window shell ───────────────────────────────────── */
const MIN_W = 640
const MIN_H = 400
const CAP_H = 32 // caption / title-bar height

const RESIZE_DIRS = ['n','ne','e','se','s','sw','w','nw']
const CURSORS = {
  n: 'n-resize', ne: 'ne-resize', e: 'e-resize', se: 'se-resize',
  s: 's-resize', sw: 'sw-resize', w: 'w-resize', nw: 'nw-resize',
}
const EDGE = 5   // px – edge hit area
const CORN = 14  // px – corner hit area

function resizeHandleStyle(dir) {
  const base = { position: 'absolute', zIndex: 30, cursor: CURSORS[dir] }
  if (dir === 'n')  return { ...base, top: 0,    left: CORN,  right: CORN,  height: EDGE }
  if (dir === 's')  return { ...base, bottom: 0, left: CORN,  right: CORN,  height: EDGE }
  if (dir === 'e')  return { ...base, right: 0,  top: CORN,   bottom: CORN, width: EDGE  }
  if (dir === 'w')  return { ...base, left: 0,   top: CORN,   bottom: CORN, width: EDGE  }
  if (dir === 'ne') return { ...base, top: 0,    right: 0,    width: CORN,  height: CORN }
  if (dir === 'se') return { ...base, bottom: 0, right: 0,    width: CORN,  height: CORN }
  if (dir === 'sw') return { ...base, bottom: 0, left: 0,     width: CORN,  height: CORN }
  if (dir === 'nw') return { ...base, top: 0,    left: 0,     width: CORN,  height: CORN }
}

function FloatingWindow({
  children, title,
  windowState, setWindowState,
  windowPos, setWindowPos,
  windowSize, setWindowSize,
}) {
  const dragRef   = useRef(null) // { startMX, startMY, startWX, startWY, wasMax, vpW }
  const resizeRef = useRef(null) // { dir, startMX, startMY, startPX, startPY, startW, startH }
  const [isInteracting, setIsInteracting] = useState(false)

  const isMax  = windowState === 'maximized'
  const isMini = windowState === 'minimized'

  /* ── Drag ── */
  function onCaptionMouseDown(e) {
    if (e.button !== 0) return
    e.preventDefault()
    setIsInteracting(true)
    dragRef.current = {
      startMX: e.clientX, startMY: e.clientY,
      startWX: windowPos.x, startWY: windowPos.y,
      wasMax: isMax,
      vpW: window.innerWidth,
    }
  }

  function onCaptionDblClick() {
    setWindowState(s => s === 'maximized' ? 'normal' : 'maximized')
  }

  /* ── Resize ── */
  function onResizeMouseDown(e, dir) {
    e.preventDefault()
    e.stopPropagation()
    setIsInteracting(true)
    resizeRef.current = {
      dir,
      startMX: e.clientX, startMY: e.clientY,
      startPX: windowPos.x, startPY: windowPos.y,
      startW: windowSize.w, startH: windowSize.h,
    }
  }

  /* ── Global mouse handlers ── */
  useEffect(() => {
    function onMove(e) {
      /* Drag */
      if (dragRef.current) {
        const { startMX, startMY, startWX, startWY, wasMax, vpW } = dragRef.current
        const dx = e.clientX - startMX
        const dy = e.clientY - startMY

        if (wasMax) {
          if (Math.abs(dy) > 8) {
            // Unmaximise: restore and keep cursor roughly over the title bar
            const ratio   = Math.min(1, startMX / vpW)
            const newX    = Math.max(0, startMX - Math.round(windowSize.w * ratio))
            const newY    = Math.max(0, e.clientY - CAP_H / 2)
            setWindowState('normal')
            setWindowPos({ x: newX, y: newY })
            dragRef.current = {
              startMX: e.clientX, startMY: e.clientY,
              startWX: newX, startWY: newY,
              wasMax: false, vpW,
            }
          }
          return
        }

        // Aero Snap: drag to very top → maximise
        if (e.clientY <= 2) {
          setWindowState('maximized')
          dragRef.current = null
          setIsInteracting(false)
          return
        }

        setWindowPos({
          x: Math.max(-(windowSize.w - 80), startWX + dx),
          y: Math.max(0, startWY + dy),
        })
        return
      }

      /* Resize */
      if (resizeRef.current) {
        const { dir, startMX, startMY, startPX, startPY, startW, startH } = resizeRef.current
        const dx = e.clientX - startMX
        const dy = e.clientY - startMY
        let nx = startPX, ny = startPY, nw = startW, nh = startH

        if (dir.includes('e')) { nw = Math.max(MIN_W, startW + dx) }
        if (dir.includes('s')) { nh = Math.max(MIN_H, startH + dy) }
        if (dir.includes('w')) { nw = Math.max(MIN_W, startW - dx); nx = startPX + startW - nw }
        if (dir.includes('n')) { nh = Math.max(MIN_H, startH - dy); ny = startPY + startH - nh }

        setWindowPos({ x: nx, y: ny })
        setWindowSize({ w: nw, h: nh })
      }
    }

    function onUp() {
      dragRef.current   = null
      resizeRef.current = null
      setIsInteracting(false)
    }

    window.addEventListener('mousemove', onMove)
    window.addEventListener('mouseup',   onUp)
    return () => {
      window.removeEventListener('mousemove', onMove)
      window.removeEventListener('mouseup',   onUp)
    }
  }, [isMax, windowPos, windowSize, setWindowState, setWindowPos, setWindowSize])

  if (isMini) return null

  const shellStyle = isMax
    ? { position: 'fixed', top: 0, left: 0, right: 0, bottom: 60, borderRadius: 0 }
    : {
        position: 'fixed',
        left: windowPos.x, top: windowPos.y,
        width: windowSize.w, height: windowSize.h,
        borderRadius: 8,
      }

  return (
    <div style={{
      ...shellStyle,
      display: 'flex', flexDirection: 'column',
      backgroundColor: '#ffffff',
      boxShadow: isMax
        ? 'none'
        : '0 32px 64px rgba(0,0,0,0.42), 0 0 0 1px rgba(0,0,0,0.13)',
      overflow: 'hidden',
      zIndex: 20,
      userSelect: isInteracting ? 'none' : 'auto',
    }}>

      {/* Resize handles — only in normal (windowed) mode */}
      {!isMax && RESIZE_DIRS.map(dir => (
        <div
          key={dir}
          style={resizeHandleStyle(dir)}
          onMouseDown={e => onResizeMouseDown(e, dir)}
        />
      ))}

      {/* ── Caption bar ── */}
      <div
        onMouseDown={onCaptionMouseDown}
        onDoubleClick={onCaptionDblClick}
        style={{
          height: CAP_H, flexShrink: 0,
          display: 'flex', alignItems: 'center',
          backgroundColor: '#ffffff',
          borderBottom: '1px solid #e8e8e8',
          cursor: 'default',
          userSelect: 'none',
        }}
      >
        {/* App identity */}
        <div style={{ flex: 1, display: 'flex', alignItems: 'center', gap: 7, paddingLeft: 12, minWidth: 0 }}>
          <img
            src={flowLogo}
            alt=""
            draggable={false}
            style={{ width: 16, height: 16, objectFit: 'contain', flexShrink: 0, pointerEvents: 'none' }}
          />
          <span style={{
            fontSize: 12, color: '#1f1f1f',
            fontFamily: "'Segoe UI Variable', 'Segoe UI', sans-serif",
            fontWeight: 400, whiteSpace: 'nowrap', pointerEvents: 'none',
          }}>
            {title}
          </span>
        </div>

        {/* Windows 11 caption buttons */}
        <div style={{ display: 'flex' }}>
          <CaptionBtn type="minimize" onClick={() => setWindowState('minimized')} />
          <CaptionBtn
            type={isMax ? 'restore' : 'maximize'}
            onClick={() => setWindowState(s => s === 'maximized' ? 'normal' : 'maximized')}
          />
          <CaptionBtn type="close" onClick={() => setWindowState('minimized')} />
        </div>
      </div>

      {/* ── Content area ──
          transform: translate(0,0) makes position:fixed children
          position relative to THIS element instead of the viewport,
          so scenarios that use position:fixed naturally fill the window. */}
      <div style={{
        flex: 1, position: 'relative', overflow: 'hidden',
        transform: 'translate(0px, 0px)',
      }}>
        {children}
      </div>
    </div>
  )
}

/* ─── Taskbar ─────────────────────────────────────────────────── */
function Taskbar({ onFlowIconClick, windowState }) {
  const [now, setNow] = useState(new Date())

  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000)
    return () => clearInterval(id)
  }, [])

  const time = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
  const date = now.toLocaleDateString([], { month: '2-digit', day: '2-digit', year: 'numeric' })

  const flowIsOpen = windowState !== 'minimized'
  const flowIsMini = windowState === 'minimized'

  return (
    <div style={{
      position: 'fixed', bottom: 0, left: 0, right: 0, height: '60px',
      backgroundColor: 'rgba(68,68,68,0.3)',
      backdropFilter: 'blur(35px)',
      display: 'flex', alignItems: 'center',
      zIndex: 100,
    }}>

      {/* Left: weather widget */}
      <div style={{
        position: 'absolute', left: '14px',
        width: '180px', height: '50px',
        overflow: 'hidden', borderRadius: '5px',
        display: 'flex', alignItems: 'center',
      }}>
        <img src={imgWeatherCloud} alt="" style={{ width: '24px', height: '17px', flexShrink: 0 }} />
        <div style={{ marginLeft: '12px', display: 'flex', flexDirection: 'column', gap: '1px' }}>
          <div style={{ display: 'flex', alignItems: 'flex-start', gap: '1px' }}>
            <span style={{ fontSize: '12.5px', fontWeight: 600, color: 'white', fontFamily: 'Roboto, sans-serif', lineHeight: 1 }}>8</span>
            <img src={imgDegreeCircle} alt="" style={{ width: '4px', height: '4px', marginTop: '2px' }} />
            <span style={{ fontSize: '12.5px', fontWeight: 600, color: 'white', fontFamily: 'Roboto, sans-serif', lineHeight: 1 }}>C</span>
          </div>
          <span style={{ fontSize: '13px', color: 'white', fontFamily: 'Roboto, sans-serif', whiteSpace: 'nowrap', lineHeight: 1.2 }}>Partly sunny</span>
        </div>
      </div>

      {/* Center: app icons */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '26px', margin: '0 auto' }}>
        <img src={imgWindows} alt="Windows" style={{ width: '29px', height: '29px', cursor: 'pointer' }} />
        <img src={imgSearch}  alt="Search"  style={{ width: '25.5px', height: '26.5px', cursor: 'pointer' }} />

        {/* Desktop view manager */}
        <div style={{ position: 'relative', width: '30px', height: '29px', cursor: 'pointer' }}>
          <div style={{ position: 'absolute', left: 0, top: '8px', width: '23px', height: '20px', background: 'linear-gradient(180deg, #5e5e5e 0%, #404040 100%)', borderRadius: '2px' }} />
          <div style={{ position: 'absolute', left: '7px', top: 0, width: '23px', height: '21px', backgroundColor: 'rgba(255,255,255,0.6)', borderRadius: '2px' }} />
        </div>

        <img src={imgChat}     alt="Chat"           style={{ width: '27.5px', height: '27px', cursor: 'pointer' }} />
        <img src={imgExplorer} alt="File Explorer"  style={{ width: '30px',   height: '27px', cursor: 'pointer' }} />
        <img src={imgEdge}     alt="Microsoft Edge" style={{ width: '30px',   height: '30px', cursor: 'pointer' }} />

        {/* Flow icon — minimize / restore */}
        <div
          onClick={onFlowIconClick}
          title={flowIsMini ? 'Restore Flow' : 'Minimize Flow'}
          style={{
            position: 'relative', width: '46px', height: '46px',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            borderRadius: '6px', cursor: 'pointer',
            backgroundColor: flowIsOpen ? 'rgba(255,255,255,0.12)' : 'transparent',
            transition: 'background-color 150ms',
          }}
          onMouseOver={e => { if (!flowIsOpen) e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.1)' }}
          onMouseOut={e => { if (!flowIsOpen) e.currentTarget.style.backgroundColor = 'transparent' }}
        >
          <img src={flowIcon} alt="Flow" style={{ width: '32px', height: '32px', objectFit: 'contain' }} />
          {/* Open indicator — single dot */}
          {flowIsOpen && (
            <div style={{ position: 'absolute', bottom: '2px', left: '50%', transform: 'translateX(-50%)', width: 4, height: 4, borderRadius: '50%', backgroundColor: PURPLE }} />
          )}
          {/* Minimised indicator — two dots */}
          {flowIsMini && (
            <div style={{ position: 'absolute', bottom: '2px', left: '50%', transform: 'translateX(-50%)', display: 'flex', gap: '3px' }}>
              <div style={{ width: 3, height: 3, borderRadius: '50%', backgroundColor: 'rgba(255,255,255,0.55)' }} />
              <div style={{ width: 3, height: 3, borderRadius: '50%', backgroundColor: 'rgba(255,255,255,0.55)' }} />
            </div>
          )}
        </div>
      </div>

      {/* Right: system tray */}
      <div style={{ position: 'absolute', right: '29px', display: 'flex', alignItems: 'center', height: '40px' }}>
        <img src={imgOverflow} alt="" style={{ width: '32px', height: '40px' }} />

        <div style={{ width: '80px', height: '40px', display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: '3px' }}>
          <div style={{ display: 'flex', gap: '4px', alignItems: 'center' }}>
            {['', '', ''].map((ch, i) => (
              <div key={i} style={{ width: '20px', height: '20px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <span style={{ fontFamily: '"Segoe Fluent Icons", "Segoe MDL2 Assets", sans-serif', fontSize: '16px', color: 'white', lineHeight: 1 }}>{ch}</span>
              </div>
            ))}
          </div>
        </div>

        <div style={{ width: '68px', height: '40px', display: 'flex', flexDirection: 'column', alignItems: 'flex-end', justifyContent: 'center', cursor: 'pointer' }}>
          <span style={{ fontSize: '12px', color: 'white', fontFamily: '"Open Sans", sans-serif', lineHeight: 1.4, whiteSpace: 'nowrap' }}>{time}</span>
          <span style={{ fontSize: '12px', color: 'white', fontFamily: '"Open Sans", sans-serif', lineHeight: 1.4, whiteSpace: 'nowrap' }}>{date}</span>
        </div>
      </div>

    </div>
  )
}

/* ─── Desktop icon ────────────────────────────────────────────── */
function DesktopIcon({ icon, label, onDoubleClick }) {
  const [hov, setHov] = useState(false)
  return (
    <div
      onDoubleClick={onDoubleClick}
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      style={{
        display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '4px',
        cursor: 'pointer', width: '72px', userSelect: 'none',
        padding: '6px 4px 4px',
        borderRadius: '4px',
        backgroundColor: hov ? 'rgba(255,255,255,0.13)' : 'transparent',
        transition: 'background-color 100ms',
      }}
    >
      {icon}
      <span style={{
        fontSize: '11px', color: 'rgba(255,255,255,0.9)',
        textShadow: '0 1px 3px rgba(0,0,0,0.95)',
        textAlign: 'center', lineHeight: 1.3,
        fontFamily: "'Segoe UI', sans-serif",
      }}>
        {label}
      </span>
    </div>
  )
}

/* ─── Desktop background ──────────────────────────────────────── */
function DesktopBackground({ onOpenSidebar }) {
  return (
    <div style={{ position: 'fixed', inset: 0, zIndex: 0 }}>
      <div style={{
        position: 'absolute', inset: 0,
        background: 'linear-gradient(135deg, #0a1628 0%, #0d1f3a 40%, #091525 100%)',
      }} />
      <div style={{
        position: 'absolute', top: '20%', left: '30%',
        width: '700px', height: '450px',
        background: 'radial-gradient(ellipse, rgba(108,92,245,0.07) 0%, transparent 70%)',
        pointerEvents: 'none',
      }} />

      {/* Desktop icons column */}
      <div style={{ position: 'absolute', top: '24px', left: '12px', display: 'flex', flexDirection: 'column', gap: '4px' }}>

        {/* Standard OS icons */}
        {[
          { emoji: '💻', label: 'This PC' },
          { emoji: '🗑️', label: 'Recycle Bin' },
          { emoji: '🌐', label: 'Edge' },
        ].map(({ emoji, label }) => (
          <DesktopIcon
            key={label}
            label={label}
            icon={<div style={{ fontSize: '32px', textShadow: '0 2px 6px rgba(0,0,0,0.6)', lineHeight: 1 }}>{emoji}</div>}
          />
        ))}

        {/* Flow — double-click opens sidebar (active state) */}
        <DesktopIcon
          label="Flow"
          icon={
            <img
              src={flowIcon} alt="Flow"
              draggable={false}
              style={{ width: 40, height: 40, objectFit: 'contain', filter: 'drop-shadow(0 2px 6px rgba(0,0,0,0.5))' }}
            />
          }
          onDoubleClick={() => onOpenSidebar?.('active')}
        />

        {/* Outlook — double-click triggers outlookPrediction state */}
        <DesktopIcon
          label="Outlook"
          icon={
            <div style={{
              width: 40, height: 40, borderRadius: 8, backgroundColor: '#0078D4',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              filter: 'drop-shadow(0 2px 6px rgba(0,0,0,0.5))',
            }}>
              <svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true">
                <path d="M4 6.5h10.2c.8 0 1.5.7 1.5 1.5v8c0 .8-.7 1.5-1.5 1.5H4c-.8 0-1.5-.7-1.5-1.5v-8c0-.8.7-1.5 1.5-1.5Zm.8 2v1.3l4.2 3.1 4.2-3.1V8.5L9 11.5 4.8 8.5Zm0 2.7v4.8H14V11.2l-4.2 3.1-4.2-3.1Z" fill="#fff" />
              </svg>
            </div>
          }
          onDoubleClick={() => onOpenSidebar?.('outlookPrediction')}
        />

        {/* Notepad — double-click triggers unrecognized state */}
        <DesktopIcon
          label="Notepad"
          icon={<div style={{ fontSize: '32px', textShadow: '0 2px 6px rgba(0,0,0,0.6)', lineHeight: 1 }}>📝</div>}
          onDoubleClick={() => onOpenSidebar?.('unrecognized')}
        />

        {/* New Context — double-click triggers learning state */}
        <DesktopIcon
          label="New Context"
          icon={
            <div style={{
              width: 40, height: 40, borderRadius: 8, backgroundColor: PURPLE,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              filter: 'drop-shadow(0 2px 6px rgba(0,0,0,0.5))',
            }}>
              <svg viewBox="0 0 24 24" width="22" height="22" fill="none" aria-hidden="true">
                <path d="M12 5v14M5 12h14" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" />
              </svg>
            </div>
          }
          onDoubleClick={() => {
              setWindowState(s => s === 'minimized' ? 'normal' : s)
              setIdx(0)
              setDashNav('contexts')
            }}
        />
      </div>
    </div>
  )
}

/* ─── Scenario navigation pill ────────────────────────────────── */
function ScenarioNav({ idx, onPrev, onNext }) {
  const s = SCENARIOS[idx]
  return (
    <div style={{
      position: 'fixed', top: '12px', left: '12px',
      zIndex: 50,
      display: 'flex', alignItems: 'center', gap: '6px',
      backgroundColor: 'rgba(0,0,0,0.58)',
      backdropFilter: 'blur(20px)',
      border: '1px solid rgba(255,255,255,0.12)',
      borderRadius: '8px',
      padding: '5px 8px',
    }}>
      <button
        onClick={onPrev}
        disabled={idx === 0}
        style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'none', border: 'none', color: idx === 0 ? 'rgba(255,255,255,0.3)' : 'rgba(255,255,255,0.85)', cursor: idx === 0 ? 'default' : 'pointer', borderRadius: '4px', padding: 0 }}
      >
        <ChevronLeftRegular style={{ fontSize: '14px' }} />
      </button>
      <img src={flowLogo} alt="" style={{ width: '20px', height: '20px', objectFit: 'contain', flexShrink: 0 }} />
      <span style={{ fontSize: '12px', color: 'rgba(255,255,255,0.9)', whiteSpace: 'nowrap', fontFamily: "'Segoe UI', sans-serif", minWidth: '180px', textAlign: 'center' }}>
        Scenario {s.num} / {SCENARIOS.length} — {s.title}
      </span>
      <button
        onClick={onNext}
        disabled={idx === SCENARIOS.length - 1}
        style={{ width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'none', border: 'none', color: idx === SCENARIOS.length - 1 ? 'rgba(255,255,255,0.3)' : 'rgba(255,255,255,0.85)', cursor: idx === SCENARIOS.length - 1 ? 'default' : 'pointer', borderRadius: '4px', padding: 0 }}
      >
        <ChevronRightRegular style={{ fontSize: '14px' }} />
      </button>
    </div>
  )
}

/* ─── Coming-soon placeholder ─────────────────────────────────── */
function Placeholder({ title }) {
  return (
    <div style={{ position: 'fixed', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 20 }}>
      <div style={{
        backgroundColor: 'rgba(255,255,255,0.07)', backdropFilter: 'blur(20px)',
        border: '1px solid rgba(255,255,255,0.13)', borderRadius: '14px',
        padding: '48px 64px', textAlign: 'center',
      }}>
        <div style={{ fontSize: '44px', marginBottom: '16px' }}>🚧</div>
        <div style={{ fontSize: '20px', fontWeight: 600, color: 'rgba(255,255,255,0.88)', marginBottom: '8px', fontFamily: "'Segoe UI Variable', 'Segoe UI', sans-serif" }}>{title}</div>
        <div style={{ fontSize: '14px', color: 'rgba(255,255,255,0.45)', fontFamily: "'Segoe UI', sans-serif" }}>Coming soon</div>
      </div>
    </div>
  )
}

/* ─── Root app ────────────────────────────────────────────────── */
export default function App() {
  const [idx, setIdx] = useState(0)

  /* App lifecycle — always starts at splash for the prototype demo */
  const [appState, setAppState] = useState('splash')

  /* ── Scene model: single source of truth for sidebar + notification card ── */
  const [appScene,         setAppScene]         = useState('desktop')
  const [sidebarCardState, setSidebarCardState] = useState('active')
  const [expandedContext,  setExpandedContext]  = useState(null)

  /* Dashboard nav tab — lifted here so desktop icons can drive navigation */
  const [dashNav, setDashNav] = useState('overview')

  /* Derive sidebar-open and card-state from current scene */
  const scene = SCENES[appScene] ?? SCENES.desktop

  /* Window state */
  const [windowState, setWindowState] = useState('normal')
  const [windowPos, setWindowPos] = useState(() => {
    const vw = typeof window !== 'undefined' ? window.innerWidth  : 1440
    const vh = typeof window !== 'undefined' ? window.innerHeight : 900
    const W  = Math.min(1160, Math.max(MIN_W, vw - 160))
    const H  = Math.min(780,  Math.max(MIN_H, vh - 140))
    return {
      x: Math.round((vw - W) / 2),
      y: Math.max(20, Math.round((vh - 60 - H) / 2)),
    }
  })
  const [windowSize, setWindowSize] = useState(() => {
    const vw = typeof window !== 'undefined' ? window.innerWidth  : 1440
    const vh = typeof window !== 'undefined' ? window.innerHeight : 900
    return {
      w: Math.min(1160, Math.max(MIN_W, vw - 160)),
      h: Math.min(780,  Math.max(MIN_H, vh - 140)),
    }
  })

  /* Splash → onboarding → dashboard */
  function handleSplashComplete()     { setAppState('onboarding') }
  function handleOnboardingComplete() { setAppState('dashboard');  setIdx(0) }

  /* Set tab + scene together whenever scenario index changes.
     Matches by partial title string — robust to array reordering. */
  useEffect(() => {
    const title = SCENARIOS[idx]?.title ?? ''
    const matchKey = Object.keys(TITLE_TO_SCENE).find(key =>
      title.toLowerCase().includes(key.toLowerCase())
    )
    const { tab, scene, sidebarState, restoreWindow } = matchKey
      ? TITLE_TO_SCENE[matchKey]
      : { tab: 'overview', scene: 'desktop' }
    setExpandedContext(null)
    setSidebarCardState(sidebarState ?? 'active')
    setDashNav(tab)
    setAppScene(scene)
    if (restoreWindow) setWindowState(s => s === 'minimized' ? 'normal' : s)
  }, [idx])

  /* Prediction timer — 8 s after sidebar opens in 'active' state → advance to 'prediction' */
  useEffect(() => {
    const sidebarIsOpen = (SCENES[appScene] ?? SCENES.desktop).sidebarOpen
    if (sidebarIsOpen && sidebarCardState === 'active') {
      const timer = setTimeout(() => setSidebarCardState('prediction'), 8000)
      return () => clearTimeout(timer)
    }
  }, [appScene, sidebarCardState])

  /* Keyboard navigation */
  useEffect(() => {
    const handler = e => {
      if (e.key === 'ArrowLeft')  setIdx(i => Math.max(i - 1, 0))
      if (e.key === 'ArrowRight') setIdx(i => Math.min(i + 1, SCENARIOS.length - 1))
    }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [])

  /* Open sidebar in a specific card state */
  function handleOpenSidebar(state = 'active') {
    setSidebarCardState(state)
    setExpandedContext(null)
    setAppScene(prev => {
      const cur = SCENES[prev] ?? SCENES.desktop
      return cur.cardState ? 'desktopCardWithSidebar' : 'desktopWithSidebar'
    })
  }

  /* Close sidebar — preserve card if one was active, reset card after slide-out */
  function handleSidebarClose() {
    setExpandedContext(null)
    setAppScene(prev => {
      const cur = SCENES[prev] ?? SCENES.desktop
      return cur.cardState ? 'desktopCard' : 'desktop'
    })
    setTimeout(() => setSidebarCardState('active'), 300)
  }

  /* ── Notification card handlers ── */
  function handleNotifSwitch() {
    // Dismiss card, open sidebar to confirm switch
    setSidebarCardState('active')
    setExpandedContext(null)
    setAppScene('desktopWithSidebar')
  }
  function handleNotifSnooze() {
    setAppScene('desktop')
  }
  function handleNotifDismiss() {
    // base → dismissed pill;  all other states → gone
    setAppScene(prev => {
      const cur = SCENES[prev] ?? SCENES.desktop
      return cur.cardState === 'base' ? 'desktopDismissed' : 'desktop'
    })
  }
  function handleNotifSeeContext() {
    // Card stays visible, sidebar opens alongside it
    setSidebarCardState('active')
    setExpandedContext(null)
    setAppScene(prev => {
      const cur = SCENES[prev] ?? SCENES.desktop
      return cur.cardState ? 'desktopCardWithSidebar' : 'desktopWithSidebar'
    })
  }
  function handleNotifWrongPrediction() {
    setAppScene('desktopWrongPrediction')
  }
  function handleNotifComplete() {
    // wrongPrediction auto-dismisses after 1 s
    setAppScene('desktop')
  }
  function handleNotifGotIt() {
    setAppScene('desktop')
  }
  function handleNotifReExpand() {
    setAppScene('desktopCard')
  }

  /* Taskbar Flow icon — toggle minimize / restore */
  function handleFlowIconClick() {
    setWindowState(s => s === 'minimized' ? 'normal' : 'minimized')
  }

  return (
    <div style={{ width: '100vw', height: '100vh', overflow: 'hidden', position: 'relative' }}>
      <DesktopBackground onOpenSidebar={handleOpenSidebar} />

      {/* Single FloatingWindow — all phases render inside it */}
      <FloatingWindow
        title="Flow"
        windowState={windowState}
        setWindowState={setWindowState}
        windowPos={windowPos}
        setWindowPos={setWindowPos}
        windowSize={windowSize}
        setWindowSize={setWindowSize}
      >
        {appState === 'splash'
          ? <Onboarding onComplete={handleSplashComplete} />
          : appState === 'onboarding'
          ? <OnboardingFlow onComplete={handleOnboardingComplete} />
          : <Dashboard activeNav={dashNav} onNavChange={setDashNav} />
        }
      </FloatingWindow>

      {/* Scenario nav pill — only during dashboard phase */}
      {appState === 'dashboard' && (
        <ScenarioNav
          idx={idx}
          onPrev={() => setIdx(i => Math.max(i - 1, 0))}
          onNext={() => setIdx(i => Math.min(i + 1, SCENARIOS.length - 1))}
        />
      )}

      <Taskbar
        onFlowIconClick={handleFlowIconClick}
        windowState={windowState}
      />

      {/* ── Notification card — shifts left when sidebar is open ── */}
      {scene.cardState && appState === 'dashboard' && (
        <div style={{
          position: 'fixed',
          bottom: 72,
          right: scene.sidebarOpen ? 376 : 24,   // 340px sidebar + 16px gap + 20px buffer
          zIndex: 80,
          transition: 'right 200ms cubic-bezier(0,0,0,1)',
        }}>
          <NotificationCard
            cardState={scene.cardState}
            onSwitch={handleNotifSwitch}
            onSnooze={handleNotifSnooze}
            onDismiss={handleNotifDismiss}
            onSeeContext={handleNotifSeeContext}
            onWrongPrediction={handleNotifWrongPrediction}
            onComplete={handleNotifComplete}
            onGotIt={handleNotifGotIt}
            onReExpand={handleNotifReExpand}
          />
        </div>
      )}

      {/* ── Flow sidebar panel — root-level fixed overlay ── */}
      <FlowSidebar
        isOpen={scene.sidebarOpen}
        onClose={handleSidebarClose}
        activeCardState={sidebarCardState}
        expandedContext={expandedContext}
        onExpandContext={setExpandedContext}
        onSwitch={handleSidebarClose}
        onLater={handleSidebarClose}
        onNotNow={handleSidebarClose}
        onAddToExisting={() => setSidebarCardState('active')}
        onCreateNew={() => setSidebarCardState('active')}
        onConnectOutlook={() => setSidebarCardState('active')}
        onAddFolder={() => setSidebarCardState('active')}
      />
    </div>
  )
}
