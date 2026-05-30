import React from 'react'

const N0   = '#FFFFFF'
const N200 = '#DEDEDE'
const N800 = '#242424'
const FONT = '"Segoe UI Variable", "Segoe UI", system-ui, sans-serif'
const OUTLOOK_BLUE = '#0078D4'

function SlackSVG({ size = 18 }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden="true" style={{ display: 'block' }}>
      <rect x="5"  y="3"  width="5" height="5" rx="2.5" fill="#36C5F0" />
      <rect x="14" y="3"  width="5" height="5" rx="2.5" fill="#2EB67D" />
      <rect x="3"  y="9"  width="5" height="5" rx="2.5" fill="#E01E5A" />
      <rect x="16" y="9"  width="5" height="5" rx="2.5" fill="#ECB22E" />
      <rect x="9"  y="16" width="5" height="5" rx="2.5" fill="#36C5F0" />
    </svg>
  )
}

function FigmaSVG({ size = 20 }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden="true" style={{ display: 'block' }}>
      <path d="M8 3h4a3 3 0 0 1 0 6H8a3 3 0 0 1 0-6Z"  fill="#F24E1E" />
      <path d="M8 9h4a3 3 0 0 1 0 6H8a3 3 0 0 1 0-6Z"  fill="#A259FF" />
      <path d="M8 15h4a3 3 0 0 1 0 6H8a3 3 0 0 1 0-6Z" fill="#1ABCFE" />
      <path d="M15 9a3 3 0 1 0 0-6h-3v6h3Z"            fill="#0ACF83" />
      <path d="M15 15a3 3 0 1 0 0-6h-3v6h3Z"           fill="#FF7262" />
    </svg>
  )
}

function VsCodeSVG({ size = 14 }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden="true" style={{ display: 'block' }}>
      <path d="M17.8 4.5 9 10.5 5.5 8.2 4 9.5l3.4 2.5L4 14.5l1.5 1.3L9 13.5l8.8 6V4.5z" fill={N0} />
    </svg>
  )
}

function OneDriveSVG({ size = 14 }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden="true" style={{ display: 'block' }}>
      <path d="M20.5 14.5c1.4 0 2.5-1.1 2.5-2.5 0-1.3-1-2.4-2.3-2.5-.2-2.5-2.3-4.5-4.8-4.5-1.5 0-2.9.7-3.8 1.8-.4-.1-.8-.2-1.2-.2-2.2 0-4 1.5-4.4 3.5C4.9 10.4 4 11.6 4 13c0 .8.3 1.5.8 2.1L20.5 14.5z" fill="#0364B8" />
      <path d="M14.2 7.8l-3.6 6.7H4.8c.3.5.8.9 1.3 1.2l14.4-.5c1.1-.2 2-1.1 2-2.2 0-1.2-.9-2.1-2-2.1h-.5c.1-.3.1-.7.1-1-.1-1.2-.8-2.1-1.9-2.1h-.1z" fill="#0078D4" />
      <path d="M6.1 14.5l7.1.5L10.6 14.5H6.1z" fill="#1490DF" />
    </svg>
  )
}

export function AppIcon({ variant, size = 32 }) {
  const radius = size >= 40 ? 10 : 6
  const base = {
    width: size, height: size, borderRadius: radius, flexShrink: 0,
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    boxSizing: 'border-box', boxShadow: '0 1px 2px rgba(0,0,0,0.08)',
  }
  const fontSize = size >= 40 ? 18 : size <= 24 ? 10 : 12

  const configs = {
    xd:       { bg: '#470137', content: <span style={{ color: N0, fontSize, fontWeight: 700, lineHeight: 1, fontFamily: FONT }}>Xd</span> },
    ps:       { bg: '#001E36', content: <span style={{ color: '#31A8FF', fontSize, fontWeight: 700, lineHeight: 1, fontFamily: FONT }}>Ps</span> },
    slack:    { bg: size >= 40 ? '#4A154B' : N0, content: <SlackSVG size={size >= 40 ? 22 : 16} /> },
    figma:    { bg: '#1E1E1E', content: <FigmaSVG size={size >= 40 ? 22 : 16} /> },
    vscode:   { bg: '#007ACC', content: <VsCodeSVG size={size >= 40 ? 16 : 12} /> },
    notion:   { bg: N0, content: <span style={{ color: N800, fontSize: size >= 40 ? 14 : 11, fontWeight: 700, lineHeight: 1, fontFamily: FONT }}>N</span>, border: `1px solid ${N200}` },
    teams:    { bg: '#5C2D91', content: <span style={{ color: N0, fontSize: size >= 40 ? 14 : 11, fontWeight: 700, lineHeight: 1, fontFamily: FONT }}>T</span> },
    spotify:  { bg: '#1DB954', content: <span style={{ color: N0, fontSize, fontWeight: 700, lineHeight: 1, fontFamily: FONT }}>♪</span> },
    onedrive: { bg: '#0364B8', content: <OneDriveSVG size={size <= 24 ? 14 : 18} /> },
    outlook:  { bg: OUTLOOK_BLUE, content: (
      <svg viewBox="0 0 24 24" width={size * 0.65} height={size * 0.65} aria-hidden="true">
        <path d="M4 6.5h10.2c.8 0 1.5.7 1.5 1.5v8c0 .8-.7 1.5-1.5 1.5H4c-.8 0-1.5-.7-1.5-1.5v-8c0-.8.7-1.5 1.5-1.5Zm.8 2v1.3l4.2 3.1 4.2-3.1V8.5L9 11.5 4.8 8.5Zm0 2.7v4.8H14V11.2l-4.2 3.1-4.2-3.1Z" fill={N0} />
      </svg>
    )},
    pdf:          { bg: '#C43B1C', content: <span style={{ color: N0, fontSize: 9, fontWeight: 700, lineHeight: 1, fontFamily: FONT }}>PDF</span> },
    word:         { bg: '#185ABD', content: <span style={{ color: N0, fontSize: size >= 40 ? 16 : 11, fontWeight: 700, lineHeight: 1, fontFamily: FONT }}>W</span> },
    notion_file:  { bg: N0, content: <span style={{ color: N800, fontSize: 11, fontWeight: 700, lineHeight: 1, fontFamily: FONT }}>N</span>, border: `1px solid ${N200}` },
  }

  const cfg = configs[variant] || configs.xd
  return (
    <div style={{ ...base, backgroundColor: cfg.bg, border: cfg.border || 'none' }}>
      {cfg.content}
    </div>
  )
}
