import { useState } from 'react'
import { Button } from '@fluentui/react-components'
import flowIcon from '../../flow-logo.png'
import desktop1 from '../../Desktop - 1.jpg'
import desktop2 from '../../Desktop - 2.jpg'
import desktop3 from '../../Desktop - 3.jpg'

const purple  = '#6C5CF5'
const neutral = { fg2: '#424242', stroke1: '#E0E0E0' }

const SLIDES = [
  {
    label: 'Meet Flow',
    headline: 'Windows that knows what you need next.',
    body: 'Flow is your intelligent workspace companion for Windows 11. It learns your patterns and switches context automatically — keeping you in the zone.',
    note: null,
    img: desktop1,
  },
  {
    label: 'How it works',
    headline: 'One card. One tap. Your workspace is ready.',
    body: 'Flow watches how you work and learns your rhythms. Before you even switch tasks, Flow has your apps, files, and windows ready and waiting.',
    note: 'The average context switch costs 23 minutes of focus. Flow gets ahead of it.',
    img: desktop2,
  },
  {
    label: 'You stay in control',
    headline: 'Flow suggests. You decide. Always.',
    body: 'Flow runs quietly in the background, surfacing the right context at the right time. One click to switch — then Flow steps back and lets you focus.',
    note: 'Designed around one finding: most people won\'t trust automation without transparency.',
    img: desktop3,
  },
]

const N = SLIDES.length

export default function Onboarding({ onComplete }) {
  const [current, setCurrent] = useState(0)

  function next() {
    if (current < N - 1) setCurrent(c => c + 1)
    else onComplete()
  }

  return (
    /* Fills whatever the FloatingWindow gives it */
    <div style={{ width: '100%', height: '100%', overflow: 'hidden', position: 'relative' }}>

      {/* ── Slide strip — 100% × N slides wide, slides by percentage ── */}
      <div style={{
        display: 'flex',
        width: `${100 * N}%`,
        height: '100%',
        transform: `translateX(${-current * (100 / N)}%)`,
        transition: 'transform 300ms cubic-bezier(0.4,0,0.2,1)',
      }}>
        {SLIDES.map((slide, i) => (
          <div
            key={i}
            style={{
              width: `${100 / N}%`,
              height: '100%',
              position: 'relative',
              flexShrink: 0,
            }}
          >
            {/* Full-bleed background image */}
            <img
              src={slide.img}
              alt=""
              style={{
                position: 'absolute', inset: 0,
                width: '100%', height: '100%',
                objectFit: 'cover', display: 'block',
              }}
            />

            {/* Left-side fade so text stays legible */}
            <div style={{
              position: 'absolute', inset: 0,
              background: 'linear-gradient(to right, rgba(255,255,255,0.88) 0%, rgba(255,255,255,0.60) 42%, rgba(255,255,255,0) 68%)',
              pointerEvents: 'none',
            }} />

            {/* Text column — left side */}
            <div style={{
              position: 'absolute',
              top: 0, left: 0, bottom: 0,
              width: '46%',
              maxWidth: 440,
              padding: '36px 40px',
              boxSizing: 'border-box',
              display: 'flex', flexDirection: 'column',
            }}>
              {/* Eyebrow */}
              <div style={{
                fontSize: 11, fontWeight: 600, color: purple,
                letterSpacing: '0.10em', textTransform: 'uppercase',
                marginBottom: 12,
                fontFamily: "'Segoe UI Variable', 'Segoe UI', sans-serif",
              }}>
                {slide.label}
              </div>

              {/* Headline */}
              <div style={{
                fontSize: 28, fontWeight: 700, color: '#141414',
                lineHeight: 1.25, marginBottom: 16,
                fontFamily: "'Segoe UI Variable', 'Segoe UI', sans-serif",
              }}>
                {slide.headline}
              </div>

              {/* Body */}
              <div style={{
                fontSize: 14, color: '#424242',
                lineHeight: 1.65, marginBottom: 20,
                fontFamily: "'Segoe UI Variable', 'Segoe UI', sans-serif",
              }}>
                {slide.body}
              </div>

              {/* Research note */}
              {slide.note && (
                <div style={{
                  fontSize: 11, fontStyle: 'italic',
                  color: '#A0A0A0', lineHeight: 1.6,
                  marginBottom: 20,
                  fontFamily: "'Segoe UI Variable', 'Segoe UI', sans-serif",
                }}>
                  {slide.note}
                </div>
              )}

              <div style={{ flex: 1 }} />

              {/* Dot indicators */}
              <div style={{ display: 'flex', gap: 6, alignItems: 'center', marginBottom: 20 }}>
                {SLIDES.map((_, di) => (
                  <div
                    key={di}
                    onClick={() => setCurrent(di)}
                    style={{
                      height: 6, borderRadius: 3,
                      width: di === current ? 20 : 6,
                      backgroundColor: di === current ? purple : neutral.stroke1,
                      cursor: 'pointer',
                      transition: 'width 200ms ease, background-color 200ms ease',
                      flexShrink: 0,
                    }}
                  />
                ))}
              </div>

              {/* CTA */}
              <Button appearance="primary" onClick={next} style={{ alignSelf: 'flex-start' }}>
                {current === N - 1 ? 'Get started' : 'Next'}
              </Button>
            </div>

          </div>
        ))}
      </div>
    </div>
  )
}
