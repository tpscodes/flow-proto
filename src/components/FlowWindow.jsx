/**
 * FlowWindow — draggable, resizable Windows-11-style application window.
 * Handles: drag by title bar, double-click to maximize/restore, minimize, close.
 * All inline styles — no CSS classes or Griffel.
 */

import { useState, useRef, useEffect } from 'react'
import flowIcon from '../../flow-logo.png'

/* ── title-bar button ─────────────────────────────────────────── */
function TitleBtn({ ch, label, onClick, dangerHover = false }) {
  const [hov, setHov] = useState(false)
  return (
    <div
      title={label}
      onMouseDown={e => e.stopPropagation()}   /* don't trigger drag */
      onClick={e => { e.stopPropagation(); onClick?.() }}
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      style={{
        width: 46, height: 32, flexShrink: 0,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        cursor: 'default',
        backgroundColor: hov ? (dangerHover ? '#c42b1c' : '#e5e5e5') : 'transparent',
        color: hov && dangerHover ? '#ffffff' : '#424242',
        fontSize: dangerHover ? 10 : 9,
        fontFamily: '"Segoe UI", sans-serif',
        transition: 'background-color 80ms, color 80ms',
        userSelect: 'none',
      }}
    >
      {ch}
    </div>
  )
}

/* ── main component ───────────────────────────────────────────── */
export default function FlowWindow({
  children,
  minimized = false,
  onMinimize,
  onClose,
  defaultW,
  defaultH,
}) {
  /* responsive defaults — computed once on mount */
  const W = defaultW ?? Math.min(1120, window.innerWidth  - 40)
  const H = defaultH ?? Math.min(740,  window.innerHeight - 100)
  const initX = Math.max(20, Math.round((window.innerWidth  - W) / 2))
  const initY = Math.max(20, Math.round((window.innerHeight - 60 - H) / 2))

  const [maximized, setMaximized] = useState(false)
  const [pos, setPos]             = useState({ x: initX, y: initY })

  /* drag tracking stored in a ref so the mousemove handler is stable */
  const drag = useRef({ on: false, sx: 0, sy: 0, px: initX, py: initY })

  /* attach document-level listeners once */
  useEffect(() => {
    const onMove = e => {
      if (!drag.current.on) return
      const nx = drag.current.px + (e.clientX - drag.current.sx)
      const ny = drag.current.py + (e.clientY - drag.current.sy)
      setPos({
        x: Math.max(0, Math.min(window.innerWidth  - W,       nx)),
        y: Math.max(0, Math.min(window.innerHeight - 60 - 80, ny)),
      })
    }
    const onUp = () => { drag.current.on = false }
    document.addEventListener('mousemove', onMove)
    document.addEventListener('mouseup',   onUp)
    return () => {
      document.removeEventListener('mousemove', onMove)
      document.removeEventListener('mouseup',   onUp)
    }
  }, [W, H])

  function startDrag(e) {
    if (e.button !== 0 || maximized) return
    drag.current = { on: true, sx: e.clientX, sy: e.clientY, px: pos.x, py: pos.y }
    e.preventDefault()
  }

  /* hide completely when minimized — parent drives this */
  if (minimized) return null

  const frameStyle = maximized
    ? { position: 'fixed', top: 0, left: 0, right: 0, bottom: 60, borderRadius: 0 }
    : { position: 'fixed', left: pos.x, top: pos.y, width: W, height: H, borderRadius: 8 }

  return (
    <div style={{
      ...frameStyle,
      zIndex: 20,
      display: 'flex', flexDirection: 'column',
      backgroundColor: '#ffffff',
      boxShadow: '0 12px 48px rgba(0,0,0,.36), 0 0 0 1px rgba(0,0,0,.1)',
      overflow: 'hidden',
    }}>

      {/* ── title bar ──────────────────────────────────────────── */}
      <div
        onMouseDown={startDrag}
        onDoubleClick={() => setMaximized(m => !m)}
        style={{
          height: 32, flexShrink: 0,
          display: 'flex', alignItems: 'center',
          backgroundColor: '#ffffff',
          borderBottom: '1px solid #e8e8e8',
          cursor: maximized ? 'default' : 'move',
          userSelect: 'none',
        }}
      >
        {/* icon + name */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 6, paddingLeft: 10, flex: 1, minWidth: 0 }}>
          <img src={flowIcon} alt="" style={{ width: 14, height: 14, objectFit: 'contain', flexShrink: 0 }} />
          <span style={{ fontSize: 12, color: '#424242', fontFamily: '"Segoe UI", sans-serif', whiteSpace: 'nowrap' }}>
            Flow — Workspace Intelligence
          </span>
        </div>

        {/* window controls */}
        <TitleBtn ch="─"                     label="Minimize" onClick={onMinimize} />
        <TitleBtn ch={maximized ? '❐' : '□'} label={maximized ? 'Restore' : 'Maximize'} onClick={() => setMaximized(m => !m)} />
        <TitleBtn ch="✕"                     label="Close"    onClick={onClose} dangerHover />
      </div>

      {/* ── content ─────────────────────────────────────────────── */}
      <div style={{ flex: 1, overflow: 'hidden', display: 'flex', flexDirection: 'column', userSelect: 'text' }}>
        {children}
      </div>
    </div>
  )
}
