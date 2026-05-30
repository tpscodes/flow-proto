# Claude Code Prompt — Flow Sidebar Panel
## Paste this entire message into Claude Code

---

Read `CLAUDE.md` first. Then read `src/components/sidebar/ActiveContextCard.jsx` in full before writing any code.

---

## Your task

Build the **Flow sidebar panel** — a Windows 11 shell-level overlay panel that slides in from the right edge of the screen. It wraps the `ActiveContextCard` component you'll find at `src/components/sidebar/ActiveContextCard.jsx`.

This is a system-level panel, not an in-app screen. It overlays the desktop like Windows Widgets.

---

## Project constraints — read before writing anything

### Styling
- **Inline styles only** — no makeStyles, no Tailwind, no CSS modules, no Griffel
- `tokens.*` do NOT resolve in inline styles — hardcode all values using the constants below
- One exception: a single `sidebar.css` file is allowed ONLY for `@media (prefers-reduced-motion)` and the scrollbar hide rule

### Stack
- Vite + React JSX (no TypeScript)
- `@fluentui/react-components` available — use ONLY `Button`, `Input` from it if needed
- No new npm packages

### Color constants — copy exactly, use everywhere
```js
const FLOW_PURPLE       = '#6C5CF5';
const FLOW_PURPLE_LIGHT = '#F5F3FF';
const FLOW_PURPLE_MUTED = '#9B8FE8';
const MS_BLUE           = '#0067C0';
const OUTLOOK_BLUE      = '#0078D4';
const N0   = '#FFFFFF';
const N25  = '#FAFAFA';
const N50  = '#F5F5F5';
const N100 = '#EFEFEF';
const N150 = '#E8E8E8';
const N200 = '#DEDEDE';
const N400 = '#A0A0A0';
const N500 = '#767676';
const N800 = '#242424';
const FONT = '"Segoe UI Variable", "Segoe UI", system-ui, sans-serif';
```

### Motion
- All transitions: `150ms cubic-bezier(0, 0, 0, 1)` for state changes
- Panel slide-in: `300ms cubic-bezier(0, 0, 0, 1)` — translate from right
- Panel slide-out: `200ms cubic-bezier(1, 0, 1, 1)` — translate to right
- Always include `prefers-reduced-motion` fallback in `sidebar.css`

---

## File structure to create

```
src/
  components/
    sidebar/
      ActiveContextCard.jsx   ← already exists, DO NOT modify
      FlowSidebar.jsx         ← main panel component (create this)
      CollapsedContextCard.jsx ← collapsed context row (create this)
      sidebar.css             ← motion + scrollbar only (create this)
```

---

## sidebar.css — contents exactly

```css
@media (prefers-reduced-motion: reduce) {
  .flow-sidebar-panel,
  .flow-sidebar-panel * {
    transition-duration: 0.01ms !important;
    animation-duration: 0.01ms !important;
  }
}

.flow-sidebar-scroll::-webkit-scrollbar {
  display: none;
}
.flow-sidebar-scroll {
  -ms-overflow-style: none;
  scrollbar-width: none;
}
```

---

## FlowSidebar.jsx — full spec

### Props
```jsx
export default function FlowSidebar({ isOpen, onClose, activeCardState = 'active' })
```

- `isOpen` — boolean, controls slide-in/out
- `onClose` — called when user clicks the overlay or presses Escape
- `activeCardState` — passed directly to `ActiveContextCard` as `cardState`

### Panel container
- **Position:** `fixed`, `top: 0`, `right: 0`, `height: 100vh`, `width: 340px`, `zIndex: 1000`
- **Background:** `#FFFFFF` at 92% opacity — `rgba(255,255,255,0.92)`. Simulates acrylic without CSS backdrop-filter (performance reasons)
- **Left border:** `1px solid #E8E8E8`
- **Box shadow:** `0 0 40px rgba(0,0,0,0.16)` — casts shadow left onto desktop
- **Slide animation:**
  - Open: `transform: translateX(0)`, `opacity: 1`
  - Closed: `transform: translateX(100%)`, `opacity: 0`
  - Transition: `transform 300ms cubic-bezier(0,0,0,1), opacity 200ms cubic-bezier(0,0,0,1)`
- **Display:** flex column, full height

### Dim overlay (behind panel)
- When `isOpen`, render a `div` behind the panel:
  - `position: fixed`, `inset: 0`, `zIndex: 999`
  - `backgroundColor: rgba(0,0,0,0.08)`
  - `opacity`: 0 when closed, 1 when open
  - `transition: opacity 300ms cubic-bezier(0,0,0,1)`
  - `pointerEvents`: none when closed, auto when open
  - Clicking it calls `onClose`

### Escape key
- Add `useEffect` with `keydown` listener — Escape calls `onClose`

---

## Panel layout — top to bottom

### SECTION 1 — Header (56px, flex row, align center)
Padding: `0 16px`. Border-bottom: `1px solid #EFEFEF`.

Left side:
- Flow logo mark image: `<img src="/flow-icon.png" />`, width 28px, height 28px
- "Flow" wordmark: 17px, weight 600, `#242424`, `8px` left of logo

Right side (pushed to end with `marginLeft: auto`):
- Close button: `×` character, 20px, `#A0A0A0`, no background, no border, cursor pointer, `padding: 4px 8px`
- On click → calls `onClose`

### SECTION 2 — Search bar
Padding: `12px 16px`. No border.

Input field (plain HTML `<input>`, NOT Fluent Input):
- `width: 100%`, `boxSizing: border-box`
- `height: 36px`, `borderRadius: 4px`
- `border: 1px solid #DEDEDE`, `backgroundColor: #F5F5F5`
- `padding: 0 12px 0 36px` (36px left for icon)
- `fontSize: 13px`, `color: #242424`, `fontFamily: FONT`
- `outline: none`
- On focus: `border: 1px solid #6C5CF5`, `backgroundColor: #FFFFFF`
- `placeholder`: "Search across all contexts..."
- Wrap in a `position: relative` div, place a search icon SVG absolute left `10px` center-vertically:
  ```jsx
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#A0A0A0" strokeWidth="2" strokeLinecap="round">
    <circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>
  </svg>
  ```

### SECTION 3 — Scrollable content area
`flex: 1`, `overflow-y: auto`, className `flow-sidebar-scroll`, `padding: 12px 16px 0`

#### 3a — Section label
"YOUR CONTEXTS" — `fontSize: 10px`, `fontWeight: 700`, `textTransform: uppercase`, `letterSpacing: 0.10em`, `color: #A0A0A0`, `marginBottom: 10px`

#### 3b — Active context card
```jsx
import ActiveContextCard from './ActiveContextCard';

<div style={{ marginBottom: 8 }}>
  <ActiveContextCard
    cardState={activeCardState}
    onSwitch={() => console.log('switch')}
    onLater={() => console.log('later')}
    onNotNow={() => console.log('not now')}
    onAddToExisting={() => console.log('add to existing')}
    onCreateNew={() => console.log('create new')}
    onConnectOutlook={() => console.log('connect outlook')}
    onAddFolder={() => console.log('add folder')}
  />
</div>
```

#### 3c — Collapsed context cards
Render two `CollapsedContextCard` components:

```jsx
<CollapsedContextCard
  name="University"
  dotColor="#9B8FE8"
  lastUsed="Last used 1 hr ago"
  appIcons={['vscode', 'notion', 'teams']}
/>
<CollapsedContextCard
  name="Personal"
  dotColor="#107C10"
  lastUsed="Last used 3 hr ago"
  appIcons={['spotify', 'onedrive', 'notion']}
/>
```

Space between cards: `8px` gap.

### SECTION 4 — Footer
`borderTop: 1px solid #EFEFEF`, `padding: 16px`, `textAlign: center`
- "Open Flow →" — `fontSize: 13px`, `fontWeight: 500`, `color: #0067C0`, cursor pointer, no underline by default, underline on hover
- On click: navigates to main Flow dashboard (call `onClose` + navigate, or just `onClose` for prototype)

---

## CollapsedContextCard.jsx — full spec

```jsx
export default function CollapsedContextCard({ name, dotColor, lastUsed, appIcons })
```

### Collapsed state (default)
- White card, `border: 1px solid #DEDEDE`, `borderRadius: 16px`, `padding: 12px 16px`
- Single row layout: dot + name + subtitle | app icons + chevron

**Left side:**
- Dot: `8px` circle, `backgroundColor: dotColor`
- Name: `14px`, weight `500`, `#242424`
- Subtitle below name: `11px`, `#A0A0A0`

**Right side:**
- 3 app icon tiles, `24×24px` each, `borderRadius: 4px`, `4px` gap
- Chevron: pointing DOWN when collapsed, UP when expanded. Use SVG:
  ```jsx
  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#C0C0C0" strokeWidth="2.2" strokeLinecap="round">
    <path d={expanded ? "M6 15l6-6 6 6" : "M6 9l6 6 6-6"} />
  </svg>
  ```

### Expanded state
- Toggle with `useState(false)`
- When expanded: show recent files below the header row, same structure as `StateActive` file rows in `ActiveContextCard`
- Animated height: use `maxHeight` transition:
  - Collapsed: `maxHeight: 56px`, `overflow: hidden`
  - Expanded: `maxHeight: 400px`, `overflow: hidden`
  - Transition: `max-height 300ms cubic-bezier(0,0,0,1)`

### App icon rendering inside CollapsedContextCard
Reuse the same icon logic from `ActiveContextCard`. To avoid duplication, copy the `AppIcon` function from `ActiveContextCard.jsx` into a new file:

```
src/components/sidebar/appIcons.jsx
```

Export `AppIcon` from there. Import it in both `ActiveContextCard.jsx` and `CollapsedContextCard.jsx`.

**Wait** — `ActiveContextCard.jsx` already exists and must NOT be modified. So instead:
- Copy the `AppIcon` function into `appIcons.jsx` as a new file
- Import it into `CollapsedContextCard.jsx`
- Leave `ActiveContextCard.jsx` untouched

### Hardcoded file data for collapsed cards (expanded state)
```js
const UNIVERSITY_FILES = [
  { icon: 'pdf',         name: 'Research_Paper_Draft.pdf', time: 'Yesterday' },
  { icon: 'notion_file', name: 'Lecture_Notes_Week8',       time: '2 days ago' },
  { icon: 'word',        name: 'Assignment_3_Final.docx',   time: '3 days ago' },
];

const PERSONAL_FILES = [
  { icon: 'pdf',  name: 'Tax_Return_2025.pdf',   time: '1 week ago' },
  { icon: 'word', name: 'CV_Latest.docx',         time: '2 weeks ago' },
];
```

---

## Integration — how to trigger the sidebar

In `App.jsx` (or wherever the main router lives), add sidebar state:

```jsx
import FlowSidebar from './components/sidebar/FlowSidebar';
import './components/sidebar/sidebar.css';

// Add to state:
const [sidebarOpen, setSidebarOpen] = React.useState(false);
const [sidebarCardState, setSidebarCardState] = React.useState('active');

// Add to JSX (outside the main app window, at root level):
<FlowSidebar
  isOpen={sidebarOpen}
  onClose={() => setSidebarOpen(false)}
  activeCardState={sidebarCardState}
/>
```

Add a trigger button somewhere visible for prototype testing:
```jsx
<button
  onClick={() => setSidebarOpen(true)}
  style={{
    position: 'fixed', bottom: 24, right: 24, zIndex: 998,
    backgroundColor: FLOW_PURPLE, color: '#fff',
    border: 'none', borderRadius: 100, padding: '10px 20px',
    fontSize: 13, fontWeight: 600, cursor: 'pointer',
    fontFamily: FONT, boxShadow: '0 4px 12px rgba(108,92,245,0.3)',
  }}
>Open Flow Panel</button>
```

---

## What NOT to do
- Do not modify `ActiveContextCard.jsx`
- Do not use makeStyles, Tailwind, tokens.*, or any CSS-in-JS
- Do not add new npm packages
- Do not create a scrollbar visible in the panel
- Do not put the sidebar inside the Flow app window chrome — it must be `position: fixed` at root level
- Do not use `backdrop-filter` — it has performance issues on Windows
- Do not hardcode `flow-icon.png` path — use `/flow-icon.png` (public folder)

---

## Verify before finishing
- [ ] Panel slides in from right, slides out to right
- [ ] Escape key closes the panel
- [ ] Clicking the dim overlay closes the panel
- [ ] Search input focuses with purple border
- [ ] Active context card renders correctly at 308px (340px - 32px padding)
- [ ] Both collapsed cards show app icons correctly
- [ ] Collapsed card expands/collapses on click with smooth height animation
- [ ] "Open Flow →" is in MS blue, not iris purple
- [ ] Logo image loads from `/flow-icon.png`
- [ ] No scrollbar visible in panel
- [ ] `prefers-reduced-motion` disables all transitions
