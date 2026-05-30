# Flow — Windows 11 AI Workspace Intelligence
**Project by Tanishq Sardar — Concept design for Microsoft Windows OS team**

## Stack
- Vite + React (JSX, no TypeScript)
- @fluentui/react-components v9.73.8 — already installed
- @fluentui/react-icons — already installed
- No additional packages needed

## Critical Styling Rules
- Use ONLY inline styles — no makeStyles, no CSS files, no Griffel
- Never use tokens.* in inline styles — they resolve to CSS variable strings and break
- Never use webLightTheme.* directly in components — import flowTheme from src/theme.js only if needed, otherwise hardcode values
- All values hardcoded as plain strings/numbers
- Reference src/fluent-tokens/ for exact Microsoft token values

## Fluent 2 Token Reference
Read src/fluent-tokens/borderRadius.ts, spacings.ts, colors.ts, fonts.ts, durations.ts for exact values.

## Flow Brand Colors (hardcoded)
```js
const brand = {
  primary: '#6C5CF5',
  primaryLight: '#F0EFFE', 
  primaryBorder: '#C4BBFB',
  primaryText: '#4133A8',
  primaryDark: '#4A34D4',
}
```

## Neutral Colors (hardcoded)
```js
const neutral = {
  bg1: '#FFFFFF',
  bg2: '#FAFAFA', 
  bg3: '#F5F5F5',
  bg4: '#EFEFEF',
  stroke1: '#E0E0E0',
  stroke2: '#EBEBEB',
  fg1: '#141414',
  fg2: '#424242',
  fg3: '#A0A0A0',
}
```

## Fluent 2 Exact Values
- borderRadiusMedium: 4px
- borderRadiusLarge: 6px
- borderRadiusXLarge: 8px
- shadow4: '0 2px 4px rgba(0,0,0,.14), 0 0 2px rgba(0,0,0,.12)'
- shadow16: '0 8px 16px rgba(0,0,0,.14), 0 0 2px rgba(0,0,0,.12)'
- shadow28: '0 14px 28px rgba(0,0,0,.24), 0 0 8px rgba(0,0,0,.2)'
- fontSizeBase100: 10px, fontSizeBase200: 12px, fontSizeBase300: 14px
- fontSizeBase400: 16px, fontSizeBase500: 20px
- fontSizeHero700: 28px, fontSizeHero800: 32px
- fontWeightRegular: 400, fontWeightSemibold: 600, fontWeightBold: 700
- durationFast: 150ms, durationNormal: 200ms, durationSlow: 300ms

## Project Structure
src/
App.jsx          — Windows 11 desktop shell + scenario navigation
main.jsx         — FluentProvider with webLightTheme
index.css        — minimal reset only
fluent-tokens/   — Microsoft source token files (reference only)
scenarios/
Scenario1.jsx  — Happy path prediction card
Scenario2.jsx  — Day one onboarding (4 screens) — ALREADY BUILT in App.jsx
Scenario3.jsx  — Dismiss + recovery
Scenario56.jsx — Sidebar + cross-context file retrieval
Scenario7.jsx  — Back-to-back meetings
Scenario10.jsx — Meeting got cancelled
Scenario14.jsx — User edits prediction
Scenario15.jsx — Privacy panel "What does Flow see?"
Scenario17.jsx — PowerPoint template suggestion
Scenario18.jsx — Outlook inline email draft
Scenario19.jsx — Word document structure help
Scenario20.jsx — Plain language file retrieval

## Windows 11 Desktop Shell (in App.jsx)
- Full screen, dark blue/navy gradient background
- Fake blurred Figma window left, fake Outlook window right
- Windows 11 taskbar bottom: Start button, Search, app icons, clock
- Flow card appears as centered overlay with backdrop-filter: blur(40px)
- Dim overlay (rgba 0,0,0,0.5) behind card
- Taskbar z-index: 100, dim overlay: 10, card: 20

## Scenario Navigation
- ScenarioNav bar: top-left corner, shows "Scenario X / 12 — Title"
- Left/right arrow buttons to switch scenarios
- Keyboard left/right arrow key support
- z-index: 50 (above desktop, below card)

## Flow Prediction Card Design (Scenarios 1, 3, 7, 10, 14)
- Width: 360px, positioned bottom-right: 24px from right, 72px from bottom (above taskbar)
- Background: rgba(255,255,255,0.96) with backdrop-filter: blur(40px)
- Border: 1px solid rgba(255,255,255,0.3)
- Border radius: 8px
- Shadow: shadow16
- Card has: eyebrow label, context name, confidence bar, app icons, action buttons

## Confidence Bar Pattern
- Full-width bar, height 6px, border-radius 3px
- Background: #E0E0E0
- Fill: #6C5CF5, width = confidence percentage
- Label: "87% confident — based on 14 past switches"

## Design Annotations
- Every scenario has an annotation strip at the very bottom of the screen
- Background: rgba(0,0,0,0.7), text: white, font-size: 11px, italic
- Shows "Design decision X — [explanation]"
- z-index: 30

## Scenario Descriptions

### Scenario 1 — Happy path
Card appears bottom-right. Shows "Switching to Client Work in 12 min". 
Confidence 87%. Apps: Figma, Chrome, Slack (colored squares).
Buttons: "Switch now" (primary), "Snooze 15 min" (subtle), "Dismiss" (subtle).

### Scenario 2 — Day one onboarding
4-screen wizard. Already built in App.jsx — extract to Scenario2.jsx exactly as-is.

### Scenario 3 — Dismiss + recovery  
User clicks Dismiss on the prediction card.
Card shrinks with animation (height collapses over 200ms).
Recovery pill appears: "Got it — Flow will learn from this. Was this prediction wrong? →"
Clicking pill shows 2-question inline form:
1. "What were you actually doing?" (dropdown: different app, different project, no switch needed)
2. "Was the timing wrong?" (yes earlier / yes later / timing was fine)
Submit: "Thanks — Flow will adjust" then pill fades out.

### Scenario 5+6 — Sidebar
Sidebar slides in from right (320px wide, full height minus taskbar).
Background: rgba(255,255,255,0.97), backdrop-filter: blur(40px).
Shows: search bar top, 3 context cards (Client Work, University, Personal).
Each context card: context name, 3 app icon squares, "last used X min ago".
One card expanded: shows recent files list (3 files with icons and names).
Cross-context retrieval: typing in search shows results from ALL contexts.

### Scenario 7 — Back-to-back meetings
Two cards stacked — "Design Review in 8 min" (top) and "Budget Meeting in 23 min" (below).
Top card active, second card dimmed (opacity 0.5).
Warning banner: "Only 8 min between meetings — limited switch time".
Confirm switches both sequentially.

### Scenario 10 — Meeting cancelled
Prediction card is showing. Then a notification slides in from top:
"Design Review has been cancelled — removing from Flow queue"
Card gracefully dismisses itself with animation.
Small toast: "Context switch cancelled. Back to focus mode."

### Scenario 14 — User edits prediction
Prediction card shows "Switching to Client Work".
User clicks edit icon (pencil) next to context name.
Dropdown opens showing all contexts: Client Work ✓, University, Personal, Freelance.
User picks "University" instead.
Card updates: "Switching to University in 12 min" — confirm as normal.

### Scenario 15 — Privacy panel
Sidebar or modal showing "What Flow sees".
Two columns: "Flow can see" (green check) / "Flow cannot see" (grey dash).
Sections: Calendar (✓), App usage patterns (✓), File names in granted folders (✓).
Never: "File contents", "Browser history", "Keystrokes", "Personal messages".
Edit button per row to change permissions.

### Scenario 17 — PowerPoint template suggestion
Shows a fake PowerPoint window (full width, dimmed).
Flow sidebar panel appears on right (like PowerPoint Designer).
Shows: "Flow noticed you're building a brand identity presentation"
3 template options with preview thumbnails (colored rectangles).
"Apply template" button — one click, Flow steps back.

### Scenario 18 — Outlook inline draft
Shows a fake Outlook compose window.
Flow suggestion bar appears below subject line:
"Based on your Design Review meeting — draft a follow-up?"
Inline draft appears in email body (greyed out, editable).
Actions: "Use this draft" / "Edit" / "Start fresh".

### Scenario 19 — Word structure help
Fake Word window open with a blank document.
User types first paragraph. Flow sidebar appears:
"Looks like a project proposal — want help structuring this?"
Shows suggested outline: Executive Summary / Problem / Solution / Timeline / Budget.
"Apply structure" creates headings in the document.

### Scenario 20 — Plain language file retrieval  
Flow sidebar open. Search bar active.
User types: "find the coffee shop logo"
Results appear: 3 files with folder path, last modified date.
Each result: file icon, name, path, "Open" button.
Shows which context each file belongs to (colored dot).

## Run Instructions
After building, run: npm run dev
Fix any console errors before finishing.
The app should run cleanly at localhost:5173 with no red console errors.