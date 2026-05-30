import React from 'react';

// ─── Color constants ──────────────────────────────────────────────────────────
const FLOW_PURPLE       = '#6C5CF5';
const FLOW_PURPLE_LIGHT = '#F5F3FF';
const FLOW_PURPLE_BORDER= '#EDE9FE';
const FLOW_PURPLE_MUTED = '#9B8FE8';
const MS_BLUE           = '#0067C0';
const OUTLOOK_BLUE      = '#0078D4';

const N0   = '#FFFFFF';
const N50  = '#F5F5F5';
const N100 = '#EFEFEF';
const N200 = '#DEDEDE';
const N400 = '#A0A0A0';
const N500 = '#767676';
const N800 = '#242424';

const FONT = '"Segoe UI Variable", "Segoe UI", system-ui, sans-serif';

// ─── Card border variants ─────────────────────────────────────────────────────
const BORDERS = {
  active:   { border: `1.5px solid ${FLOW_PURPLE}`, boxShadow: '0 2px 8px rgba(108,92,245,0.12)' },
  inactive: { border: `1px solid ${N200}`,           boxShadow: '0 1px 4px rgba(0,0,0,0.08)' },
  dashed:   { border: `1.5px dashed ${N200}`,        boxShadow: 'none' },
};

// ─── Tiny helpers ─────────────────────────────────────────────────────────────
function Divider({ color = N100, margin = '12px 0 0' }) {
  return <div style={{ height: 1, backgroundColor: color, margin }} />;
}

function SectionLabel({ children }) {
  return (
    <div style={{
      fontSize: 11, fontWeight: 600,
      letterSpacing: '0.01em', color: N400, fontFamily: FONT,
    }}>
      {children}
    </div>
  );
}

// ─── SVG glyphs ──────────────────────────────────────────────────────────────
function SlackSVG({ size = 18 }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden="true" style={{ display: 'block' }}>
      <rect x="5"  y="3"  width="5" height="5" rx="2.5" fill="#36C5F0" />
      <rect x="14" y="3"  width="5" height="5" rx="2.5" fill="#2EB67D" />
      <rect x="3"  y="9"  width="5" height="5" rx="2.5" fill="#E01E5A" />
      <rect x="16" y="9"  width="5" height="5" rx="2.5" fill="#ECB22E" />
      <rect x="9"  y="16" width="5" height="5" rx="2.5" fill="#36C5F0" />
    </svg>
  );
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
  );
}

function VsCodeSVG({ size = 14 }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden="true" style={{ display: 'block' }}>
      <path d="M17.8 4.5 9 10.5 5.5 8.2 4 9.5l3.4 2.5L4 14.5l1.5 1.3L9 13.5l8.8 6V4.5z" fill={N0} />
    </svg>
  );
}

function LightningSVG() {
  return (
    <svg viewBox="0 0 24 24" width={13} height={13} aria-hidden="true" style={{ display: 'block', flexShrink: 0 }}>
      <path d="M13.5 1.5 5 13h5l-1 9.5L19 11h-5l-.5-9.5Z" fill={FLOW_PURPLE} />
    </svg>
  );
}

function InfoSVG() {
  return (
    <svg viewBox="0 0 24 24" width={13} height={13} aria-hidden="true" style={{ display: 'block', flexShrink: 0 }}>
      <circle cx="12" cy="12" r="10" fill="none" stroke={N400} strokeWidth="1.8" />
      <path d="M12 10.2v6.2" stroke={N400} strokeWidth="1.8" strokeLinecap="round" />
      <circle cx="12" cy="7.8" r="1" fill={N400} />
    </svg>
  );
}

function QuestionSVG() {
  return (
    <svg viewBox="0 0 24 24" width={20} height={20} aria-hidden="true" style={{ display: 'block' }}>
      <path d="M9.4 9.1a2.7 2.7 0 1 1 5.2 1c0 1.8-2.6 2-2.6 3.8"
        fill="none" stroke={N400} strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="12" cy="17.5" r="1.1" fill={N400} />
    </svg>
  );
}

function FolderSVG() {
  return (
    <svg viewBox="0 0 24 24" width={18} height={18} aria-hidden="true" style={{ display: 'block', flexShrink: 0 }}>
      <path d="M3 7.5A2.5 2.5 0 0 1 5.5 5H10l2 2h6.5A2.5 2.5 0 0 1 21 9.5v8A2.5 2.5 0 0 1 18.5 20h-13A2.5 2.5 0 0 1 3 17.5z"
        fill="none" stroke={N400} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

// ─── App icon components ──────────────────────────────────────────────────────
function AppIcon({ variant, size = 32 }) {
  const radius = size >= 40 ? 10 : 6;
  const base = {
    width: size, height: size, borderRadius: radius, flexShrink: 0,
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    boxSizing: 'border-box', boxShadow: '0 1px 2px rgba(0,0,0,0.08)',
  };
  const fontSize = size >= 40 ? 18 : size <= 24 ? 10 : 12;

  const configs = {
    xd:     { bg: '#470137', content: <span style={{ color: N0, fontSize, fontWeight: 700, lineHeight: 1, fontFamily: FONT }}>Xd</span> },
    ps:     { bg: '#001E36', content: <span style={{ color: '#31A8FF', fontSize, fontWeight: 700, lineHeight: 1, fontFamily: FONT }}>Ps</span> },
    slack:  { bg: size >= 40 ? '#4A154B' : N0, content: <SlackSVG size={size >= 40 ? 22 : 16} /> },
    figma:  { bg: '#1E1E1E', content: <FigmaSVG size={size >= 40 ? 22 : 16} /> },
    vscode: { bg: '#007ACC', content: <VsCodeSVG size={size >= 40 ? 16 : 12} /> },
    notion: { bg: N0, content: <span style={{ color: N800, fontSize: size >= 40 ? 14 : 11, fontWeight: 700, lineHeight: 1, fontFamily: FONT }}>N</span>, border: `1px solid ${N200}` },
    teams:  { bg: '#5C2D91', content: <span style={{ color: N0, fontSize: size >= 40 ? 14 : 11, fontWeight: 700, lineHeight: 1, fontFamily: FONT }}>T</span> },
    spotify:{ bg: '#1DB954', content: <span style={{ color: N0, fontSize, fontWeight: 700, lineHeight: 1, fontFamily: FONT }}>♪</span> },
    outlook:{ bg: OUTLOOK_BLUE, content: (
      <svg viewBox="0 0 24 24" width={size * 0.65} height={size * 0.65} aria-hidden="true">
        <path d="M4 6.5h10.2c.8 0 1.5.7 1.5 1.5v8c0 .8-.7 1.5-1.5 1.5H4c-.8 0-1.5-.7-1.5-1.5v-8c0-.8.7-1.5 1.5-1.5Zm.8 2v1.3l4.2 3.1 4.2-3.1V8.5L9 11.5 4.8 8.5Zm0 2.7v4.8H14V11.2l-4.2 3.1-4.2-3.1Z" fill={N0} />
      </svg>
    )},
    pdf:    { bg: '#C43B1C', content: <span style={{ color: N0, fontSize: 9, fontWeight: 700, lineHeight: 1, fontFamily: FONT }}>PDF</span> },
    word:   { bg: '#185ABD', content: <span style={{ color: N0, fontSize: size >= 40 ? 16 : 11, fontWeight: 700, lineHeight: 1, fontFamily: FONT }}>W</span> },
    notion_file: { bg: N0, content: <span style={{ color: N800, fontSize: 11, fontWeight: 700, lineHeight: 1, fontFamily: FONT }}>N</span>, border: `1px solid ${N200}` },
  };

  const cfg = configs[variant] || configs.xd;
  return (
    <div style={{ ...base, backgroundColor: cfg.bg, border: cfg.border || 'none' }}>
      {cfg.content}
    </div>
  );
}

// ─── App tile (large, tappable) ───────────────────────────────────────────────
function AppTile({ variant, label }) {
  const [hovered, setHovered] = React.useState(false);
  return (
    <div
      role="button"
      tabIndex={0}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        display: 'flex', flexDirection: 'column', alignItems: 'center',
        gap: 6, cursor: 'pointer', borderRadius: 8, padding: 4,
        transition: 'all 150ms cubic-bezier(0,0,0,1)',
        boxShadow: hovered ? '0 4px 12px rgba(0,0,0,0.12)' : 'none',
        background: hovered ? N50 : 'transparent',
      }}
    >
      <AppIcon variant={variant} size={44} />
      <span style={{ fontSize: 10, color: N500, fontFamily: FONT, textAlign: 'center' }}>{label}</span>
    </div>
  );
}

// ─── File row ─────────────────────────────────────────────────────────────────
function FileRow({ iconVariant, name, timestamp, showOpen = true }) {
  const [hovered, setHovered] = React.useState(false);
  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        display: 'flex', alignItems: 'center', gap: 10, padding: '9px 0',
        background: hovered ? N50 : 'transparent',
        transition: 'background 150ms cubic-bezier(0,0,0,1)',
        borderRadius: 4,
      }}
    >
      <AppIcon variant={iconVariant} size={32} />
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{
          fontSize: 13, fontWeight: 500, color: N800, fontFamily: FONT,
          whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis',
        }}>{name}</div>
        <div style={{ fontSize: 11, color: N400, fontFamily: FONT, marginTop: 2 }}>{timestamp}</div>
      </div>
      {showOpen && (
        <span style={{
          fontSize: 12, fontWeight: 500, color: MS_BLUE,
          cursor: 'pointer', flexShrink: 0, fontFamily: FONT,
        }}>Open</span>
      )}
    </div>
  );
}

// ─── Prediction strip ─────────────────────────────────────────────────────────
function PredictionStrip({ onSwitch, onLater }) {
  const [switchHover, setSwitchHover] = React.useState(false);
  const [laterHover, setLaterHover] = React.useState(false);
  return (
    <div style={{
      borderTop: `1px solid ${FLOW_PURPLE_BORDER}`,
      backgroundColor: FLOW_PURPLE_LIGHT,
      borderRadius: '0 0 8px 8px',
      padding: '10px 12px',
    }}>
      <div style={{ display: 'flex', alignItems: 'flex-start', gap: 8, justifyContent: 'space-between' }}>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <LightningSVG />
            <span style={{ fontSize: 13, fontWeight: 600, color: FLOW_PURPLE, fontFamily: FONT }}>
              Design review in 14 min
            </span>
          </div>
          <div style={{ fontSize: 12, color: FLOW_PURPLE_MUTED, fontFamily: FONT, marginTop: 3, paddingLeft: 19 }}>
            — switch workspace?
          </div>
        </div>
        <div style={{ display: 'flex', gap: 6, flexShrink: 0, alignItems: 'center' }}>
          <button
            onClick={onSwitch}
            onMouseEnter={() => setSwitchHover(true)}
            onMouseLeave={() => setSwitchHover(false)}
            style={{
              height: 28, borderRadius: 100, border: 'none', cursor: 'pointer',
              backgroundColor: switchHover ? '#5849e0' : FLOW_PURPLE,
              color: N0, fontSize: 11, fontWeight: 600, fontFamily: FONT,
              padding: '0 12px', transition: 'all 150ms cubic-bezier(0,0,0,1)',
            }}
          >Switch</button>
          <button
            onClick={onLater}
            onMouseEnter={() => setLaterHover(true)}
            onMouseLeave={() => setLaterHover(false)}
            style={{
              height: 28, borderRadius: 100, cursor: 'pointer',
              border: `1px solid ${FLOW_PURPLE}`,
              backgroundColor: laterHover ? FLOW_PURPLE_LIGHT : 'transparent',
              color: FLOW_PURPLE, fontSize: 11, fontWeight: 600, fontFamily: FONT,
              padding: '0 12px', transition: 'all 150ms cubic-bezier(0,0,0,1)',
            }}
          >Later</button>
        </div>
      </div>
    </div>
  );
}

// ─── Context card header (shared) ─────────────────────────────────────────────
function CardHeader({ dotColor, name, appIcons, isExpanded, subtitle }) {
  return (
    <>
      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 8 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, minWidth: 0, flex: 1 }}>
          <div style={{ width: 8, height: 8, borderRadius: '50%', backgroundColor: dotColor, flexShrink: 0 }} />
          <span style={{
            fontSize: 15, fontWeight: 700, color: N800, fontFamily: FONT,
            whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis',
          }}>{name}</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 4, flexShrink: 0 }}>
          {appIcons.map(v => <AppIcon key={v} variant={v} size={28} />)}
          <span style={{ fontSize: 10, color: N400, marginLeft: 4, lineHeight: 1 }}>
            {isExpanded ? '▲' : '▼'}
          </span>
        </div>
      </div>
      <div style={{ fontSize: 11, color: N400, fontFamily: FONT, marginTop: 3 }}>{subtitle}</div>
    </>
  );
}

// ─── STATE 1 — Active context ─────────────────────────────────────────────────
function StateActive() {
  return (
    <div style={{ ...BORDERS.active, backgroundColor: N0, borderRadius: 8, fontFamily: FONT, overflow: 'hidden' }}>
      <div style={{ padding: 16 }}>
        <CardHeader
          dotColor={FLOW_PURPLE}
          name="Client Work"
          appIcons={['xd', 'ps', 'slack']}
          isExpanded={true}
          subtitle="Last used 2 min ago"
        />
        <div style={{ marginTop: 16 }}>
          <SectionLabel>Open now</SectionLabel>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 8, marginTop: 10 }}>
            <AppTile variant="xd"    label="Adobe XD" />
            <AppTile variant="ps"    label="Photoshop" />
            <AppTile variant="slack" label="Slack" />
            <AppTile variant="figma" label="Figma" />
          </div>
        </div>
        <Divider />
        <div style={{ marginTop: 12 }}>
          <SectionLabel>Recent files</SectionLabel>
          <div style={{ marginTop: 6 }}>
            <FileRow iconVariant="pdf"  name="Brand_Guidelines_v3.pdf" timestamp="10 min ago" />
            <Divider color={N50} margin="0" />
            <FileRow iconVariant="xd"   name="Moodboard_Final.xd"       timestamp="2 hr ago" />
            <Divider color={N50} margin="0" />
            <FileRow iconVariant="word" name="Client_Brief.docx"         timestamp="Yesterday" />
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── STATE 2 — Prediction pending ────────────────────────────────────────────
function StatePrediction({ onSwitch, onLater }) {
  return (
    <div style={{ ...BORDERS.active, backgroundColor: N0, borderRadius: 8, fontFamily: FONT, overflow: 'hidden' }}>
      <div style={{ padding: 16 }}>
        <CardHeader
          dotColor={FLOW_PURPLE}
          name="Client Work"
          appIcons={['xd', 'ps', 'slack']}
          isExpanded={true}
          subtitle="Last used 2 min ago"
        />
        <div style={{ marginTop: 16 }}>
          <SectionLabel>Open now</SectionLabel>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 8, marginTop: 10 }}>
            <AppTile variant="xd"    label="Adobe XD" />
            <AppTile variant="ps"    label="Photoshop" />
            <AppTile variant="slack" label="Slack" />
            <AppTile variant="figma" label="Figma" />
          </div>
        </div>
        <Divider />
        <div style={{ marginTop: 12 }}>
          <SectionLabel>Recent files</SectionLabel>
          <div style={{ marginTop: 6 }}>
            <FileRow iconVariant="pdf"  name="Brand_Guidelines_v3.pdf" timestamp="10 min ago" />
            <Divider color={N50} margin="0" />
            <FileRow iconVariant="xd"   name="Moodboard_Final.xd"       timestamp="2 hr ago" />
            <Divider color={N50} margin="0" />
            <FileRow iconVariant="word" name="Client_Brief.docx"         timestamp="Yesterday" />
          </div>
        </div>
      </div>
      <PredictionStrip onSwitch={onSwitch} onLater={onLater} />
    </div>
  );
}

// ─── STATE 3 — Cross-context file retrieval ───────────────────────────────────
function StateCrossContext() {
  return (
    <div style={{ ...BORDERS.inactive, backgroundColor: N0, borderRadius: 8, fontFamily: FONT, padding: 16 }}>
      <CardHeader
        dotColor={FLOW_PURPLE_MUTED}
        name="University"
        appIcons={['vscode', 'notion', 'teams']}
        isExpanded={true}
        subtitle="Last used 1 hr ago"
      />
      <Divider />
      <div style={{ marginTop: 12 }}>
        <SectionLabel>Recent files</SectionLabel>
        <div style={{ marginTop: 6 }}>
          <FileRow iconVariant="pdf"         name="Research_Paper_Draft.pdf" timestamp="Yesterday" />
          <Divider color={N50} margin="0" />
          <FileRow iconVariant="notion_file" name="Lecture_Notes_Week8"       timestamp="2 days ago" />
          <Divider color={N50} margin="0" />
          <FileRow iconVariant="word"        name="Assignment_3_Final.docx"   timestamp="3 days ago" />
        </div>
      </div>
      <div style={{ fontSize: 11, color: N400, fontStyle: 'italic', fontFamily: FONT, marginTop: 10 }}>
        Grabbing a file won't switch your context.
      </div>
    </div>
  );
}

// ─── STATE 4 — Outlook prediction (no active context) ────────────────────────
function StateOutlookPrediction({ onSwitch, onNotNow }) {
  const [switchHover, setSwitchHover] = React.useState(false);
  return (
    <div style={{ ...BORDERS.active, backgroundColor: N0, borderRadius: 8, fontFamily: FONT, padding: 16 }}>
      {/* Source row */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
        <AppIcon variant="outlook" size={20} />
        <span style={{ fontSize: 11, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.06em', color: OUTLOOK_BLUE, fontFamily: FONT }}>
          Found in Outlook
        </span>
      </div>

      {/* Meeting info */}
      <div style={{ marginTop: 14 }}>
        <div style={{ fontSize: 17, fontWeight: 700, color: N800, fontFamily: FONT, lineHeight: 1.25 }}>
          Meeting with Priya Sharma
        </div>
        <div style={{ fontSize: 13, color: N500, fontFamily: FONT, marginTop: 4 }}>
          Design Review · Today at 3:00 PM
        </div>
      </div>

      {/* Context match */}
      <div style={{ marginTop: 14 }}>
        <SectionLabel>Looks like</SectionLabel>
        <div style={{ marginTop: 8, display: 'inline-flex', alignItems: 'center', gap: 8,
          border: `1.5px solid ${FLOW_PURPLE}`, borderRadius: 100, padding: '6px 14px' }}>
          <div style={{ width: 8, height: 8, borderRadius: '50%', backgroundColor: FLOW_PURPLE }} />
          <span style={{ fontSize: 13, fontWeight: 600, color: N800, fontFamily: FONT }}>Client Work</span>
        </div>
        <div style={{ fontSize: 11, color: N400, fontStyle: 'italic', fontFamily: FONT, marginTop: 6 }}>
          Based on recent files and meeting attendees.
        </div>
      </div>

      {/* Relevant files */}
      <div style={{ marginTop: 12 }}>
        <SectionLabel>Relevant files</SectionLabel>
        <div style={{ marginTop: 6 }}>
          <FileRow iconVariant="xd"  name="Design_System_v3.xd"      timestamp="Yesterday"  showOpen={false} />
          <Divider color={N50} margin="0" />
          <FileRow iconVariant="pdf" name="Brand_Guidelines_v3.pdf"  timestamp="2 days ago" showOpen={false} />
        </div>
      </div>

      {/* Actions */}
      <div style={{ marginTop: 16 }}>
        <button
          onClick={onSwitch}
          onMouseEnter={() => setSwitchHover(true)}
          onMouseLeave={() => setSwitchHover(false)}
          style={{
            width: '100%', height: 44, borderRadius: 100, border: 'none', cursor: 'pointer',
            backgroundColor: switchHover ? '#5849e0' : FLOW_PURPLE,
            color: N0, fontSize: 14, fontWeight: 600, fontFamily: FONT,
            transition: 'all 150ms cubic-bezier(0,0,0,1)',
          }}
        >Switch to Client Work</button>
        <button
          onClick={onNotNow}
          style={{
            display: 'block', width: '100%', marginTop: 8, background: 'none',
            border: 'none', cursor: 'pointer', fontSize: 12, color: N400,
            fontFamily: FONT, textAlign: 'center',
          }}
        >Not now</button>
      </div>

      {/* Privacy note */}
      <div style={{ marginTop: 12, paddingTop: 12, borderTop: `1px solid ${N100}` }}>
        <div style={{ display: 'flex', alignItems: 'flex-start', gap: 6 }}>
          <InfoSVG />
          <span style={{ fontSize: 11, color: N400, fontFamily: FONT, lineHeight: 1.5 }}>
            Flow only reads your calendar — never email content.
          </span>
        </div>
      </div>
    </div>
  );
}

// ─── STATE 5 — Unrecognized context ──────────────────────────────────────────
function StateUnrecognized({ onAddToExisting, onCreateNew }) {
  const [btnHover, setBtnHover] = React.useState(false);
  return (
    <div style={{ ...BORDERS.dashed, backgroundColor: N0, borderRadius: 8, fontFamily: FONT, padding: 24 }}>
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' }}>
        {/* Icon */}
        <div style={{
          width: 52, height: 52, borderRadius: '50%', backgroundColor: N100,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}>
          <QuestionSVG />
        </div>

        <div style={{ fontSize: 15, fontWeight: 600, color: N800, fontFamily: FONT, marginTop: 14 }}>
          Flow doesn't recognise this yet.
        </div>
        <div style={{ fontSize: 13, color: N500, fontFamily: FONT, marginTop: 6, maxWidth: 240, lineHeight: 1.5 }}>
          You're working in something outside your set up contexts.
        </div>

        {/* Buttons */}
        <div style={{ width: '100%', marginTop: 20 }}>
          <button
            onClick={onAddToExisting}
            onMouseEnter={() => setBtnHover(true)}
            onMouseLeave={() => setBtnHover(false)}
            style={{
              width: '100%', height: 40, borderRadius: 100, cursor: 'pointer',
              border: `1px solid ${N200}`,
              backgroundColor: btnHover ? N50 : N0,
              color: N800, fontSize: 13, fontWeight: 500, fontFamily: FONT,
              transition: 'all 150ms cubic-bezier(0,0,0,1)',
            }}
          >Add to existing context</button>
          <button
            onClick={onCreateNew}
            style={{
              display: 'block', width: '100%', marginTop: 8,
              background: 'none', border: 'none', cursor: 'pointer',
              fontSize: 13, color: MS_BLUE, fontFamily: FONT,
            }}
          >Create new context</button>
        </div>

        <div style={{ fontSize: 11, color: N400, fontStyle: 'italic', fontFamily: FONT, marginTop: 14 }}>
          Flow only tracks what you've given it access to.
        </div>
      </div>
    </div>
  );
}

// ─── STATE 6 — Learning / limited permissions ─────────────────────────────────
function StateLearning({ onConnectOutlook, onAddFolder }) {
  return (
    <div style={{ ...BORDERS.active, backgroundColor: N0, borderRadius: 8, fontFamily: FONT, padding: 16 }}>
      <CardHeader
        dotColor={FLOW_PURPLE}
        name="Client Work"
        appIcons={[]}
        isExpanded={true}
        subtitle="Last used 2 min ago"
      />
      <Divider />

      {/* Progress */}
      <div style={{ marginTop: 12 }}>
        <div style={{ fontSize: 12, color: N500, fontWeight: 500, fontFamily: FONT }}>
          Day 2 of 3 — building patterns
        </div>
        <div style={{
          height: 6, borderRadius: 100, backgroundColor: N100, marginTop: 8, overflow: 'hidden',
        }}>
          <div style={{ width: '66%', height: '100%', borderRadius: 100, backgroundColor: FLOW_PURPLE }} />
        </div>
      </div>

      {/* Unlock rows */}
      <div style={{ marginTop: 14, display: 'flex', flexDirection: 'column', gap: 6 }}>
        {[
          { icon: <AppIcon variant="outlook" size={20} />, text: 'Connect Outlook to see meeting predictions', action: 'Connect →', onClick: onConnectOutlook },
          { icon: <FolderSVG />, text: 'Add folder access to unlock file suggestions', action: 'Add →', onClick: onAddFolder },
        ].map(({ icon, text, action, onClick }) => (
          <div key={text} style={{
            display: 'flex', alignItems: 'center', gap: 10,
            backgroundColor: N50, borderRadius: 8, padding: '10px 12px',
          }}>
            {icon}
            <span style={{ flex: 1, fontSize: 12, fontWeight: 500, color: N800, fontFamily: FONT, lineHeight: 1.4 }}>{text}</span>
            <button onClick={onClick} style={{
              background: 'none', border: 'none', cursor: 'pointer',
              fontSize: 12, color: MS_BLUE, fontFamily: FONT, flexShrink: 0, fontWeight: 500,
            }}>{action}</button>
          </div>
        ))}
      </div>

      <div style={{ fontSize: 11, color: N400, fontStyle: 'italic', fontFamily: FONT, marginTop: 10 }}>
        These unlock predictions and file suggestions.
      </div>
    </div>
  );
}

// ─── Main export ──────────────────────────────────────────────────────────────
export default function ActiveContextCard({
  cardState = 'active',
  onSwitch,
  onLater,
  onNotNow,
  onAddToExisting,
  onCreateNew,
  onConnectOutlook,
  onAddFolder,
}) {
  switch (cardState) {
    case 'prediction':       return <StatePrediction onSwitch={onSwitch} onLater={onLater} />;
    case 'crossContext':     return <StateCrossContext />;
    case 'outlookPrediction':return <StateOutlookPrediction onSwitch={onSwitch} onNotNow={onNotNow} />;
    case 'unrecognized':     return <StateUnrecognized onAddToExisting={onAddToExisting} onCreateNew={onCreateNew} />;
    case 'learning':         return <StateLearning onConnectOutlook={onConnectOutlook} onAddFolder={onAddFolder} />;
    default:                 return <StateActive />;
  }
}

// ─── Demo (uncomment to test) ─────────────────────────────────────────────────
// function Demo() {
//   const [state, setState] = React.useState('active');
//   const states = ['active','prediction','crossContext','outlookPrediction','unrecognized','learning'];
//   return (
//     <div style={{ padding: 24, background: '#F0F0F0', minHeight: '100vh', fontFamily: FONT }}>
//       <div style={{ display: 'flex', gap: 8, marginBottom: 16, flexWrap: 'wrap' }}>
//         {states.map(s => (
//           <button key={s} onClick={() => setState(s)} style={{
//             padding: '4px 12px', fontSize: 11, cursor: 'pointer', borderRadius: 100,
//             background: state === s ? FLOW_PURPLE : N0,
//             color: state === s ? N0 : N800,
//             border: `1px solid ${state === s ? FLOW_PURPLE : N200}`,
//             fontFamily: FONT,
//           }}>{s}</button>
//         ))}
//       </div>
//       <div style={{ width: 308, margin: '0 auto' }}>
//         <ActiveContextCard cardState={state} />
//       </div>
//     </div>
//   );
// }
