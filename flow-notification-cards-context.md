# Flow — Notification Cards (Phase 1)
## Context document for Claude Code implementation
**Tanishq Sardar · May 2026**

---

## What this document is

This document gives Claude Code everything it needs to build the Phase 1 notification card component. It covers the component structure, all five states, exact anatomy, state transition logic, sidebar connection logic, and the reasoning behind every design decision — so when the full app is wired together in Phase 3, the logic is already embedded and consistent.

---

## Where this component lives

```
src/
  components/
    NotificationCard/
      NotificationCard.jsx     ← main component (build here)
      NotificationCard.css     ← not needed — inline styles only
  App.jsx                      ← mounts NotificationCard over the Windows shell
```

The notification card is a **separate surface from the sidebar**. It is not inside the sidebar. It floats over the Windows 11 desktop shell, positioned bottom-right, above the taskbar. The sidebar is on the right edge of the screen. They are independent components that communicate via shared state (lifted to App.jsx or a context provider).

---

## Code conventions — match existing codebase exactly

From `ActiveContextCard.jsx` — follow these patterns without deviation:

```js
// Color constants — hardcoded, no tokens.*
const FLOW_PURPLE       = '#6C5CF5';
const FLOW_PURPLE_LIGHT = '#F5F3FF';
const FLOW_PURPLE_BORDER= '#EDE9FE';
const FLOW_PURPLE_MUTED = '#9B8FE8';
const MS_BLUE           = '#0067C0';

const N0   = '#FFFFFF';
const N50  = '#F5F5F5';
const N100 = '#EFEFEF';
const N200 = '#DEDEDE';
const N400 = '#A0A0A0';
const N500 = '#767676';
const N800 = '#242424';

const FONT = '"Segoe UI Variable", "Segoe UI", system-ui, sans-serif';
```

- **Inline styles only** — no makeStyles, no Griffel, no Tailwind, no CSS files
- **tokens.* do not resolve in inline styles** — always use hardcoded values above
- **Fluent UI components** used only for Button, Input, Checkbox, Text where needed
- **No TypeScript** — JSX only
- **Transition timing**: `'all 150ms cubic-bezier(0,0,0,1)'` — use this everywhere

---

## Component architecture

Follow the exact same pattern as `ActiveContextCard.jsx`:

```jsx
// One sub-component per state
function StateBase({ onSwitch, onSnooze, onDismiss, onSeeContext, onWrongPrediction }) { ... }
function StateDismissed({ onReExpand }) { ... }
function StateRecovery({ onSwitch, onDismiss, onSeeContext }) { ... }
function StateBackToBack({ onGotIt }) { ... }
function StateWrongPrediction() { ... }  // transitional — auto-disappears after 1s
function StateCancelled({ onDismiss }) { ... }

// Main export with state switch
export default function NotificationCard({
  cardState = 'base',
  onSwitch,
  onSnooze,
  onDismiss,
  onSeeContext,
  onWrongPrediction,
  onGotIt,
  onReExpand,
}) {
  switch (cardState) {
    case 'base':            return <StateBase ... />;
    case 'dismissed':       return <StateDismissed ... />;
    case 'recovery':        return <StateRecovery ... />;
    case 'backToBack':      return <StateBackToBack ... />;
    case 'wrongPrediction': return <StateWrongPrediction />;
    case 'cancelled':       return <StateCancelled ... />;
    default:                return null;
  }
}
```

---

## Positioning

The card floats over the desktop shell. In App.jsx, position it absolutely:

```jsx
// In App.jsx, inside the Windows shell div
<div style={{
  position: 'absolute',
  bottom: 72,          // above taskbar (taskbar is ~48px + gap)
  right: 24,
  zIndex: 100,
}}>
  <NotificationCard cardState={cardState} ... />
</div>
```

When `cardState` is null or undefined, render nothing — the card is not always present.

---

## State 0 — Base card (the prediction)

**When it appears:** 12 minutes before a calendar event.
**Why 12 min:** Enough time to switch contexts and mentally settle before the meeting. Not so early it feels irrelevant.

### Anatomy (top to bottom)
```
┌─────────────────────────────────────────┐
│ ● Design Review          in 12 min      │  ← header row
├─────────────────────────────────────────┤  ← 0.5px divider
│ ████████████████████░░░░░ (conf. bar)   │  ← 3px bar, FLOW_PURPLE fill, ~78%
│                                         │
│ [Figma] [Notion] [Miro]                 │  ← app chips
│                                         │
│ See context →                           │  ← muted text link
│                                         │
│ [    Switch    ] [Snooze] [Dismiss]     │  ← actions
│                                         │
│ Wrong prediction?                       │  ← secondary text link
└─────────────────────────────────────────┘
```

### Exact styles
- Card: `backgroundColor: N0, borderRadius: 12, width: 300, padding: 0, overflow: 'hidden'`
- Card border: `1px solid ${N200}, boxShadow: '0 4px 16px rgba(0,0,0,0.12)'`
- Header row: `padding: '10px 14px 9px', display: 'flex', alignItems: 'center', gap: 8`
- Purple dot: `width: 8, height: 8, borderRadius: '50%', backgroundColor: FLOW_PURPLE, flexShrink: 0`
- Meeting name: `fontSize: 14, fontWeight: 600, color: N800`
- Time remaining: `fontSize: 13, color: N400, marginLeft: 'auto'`
- Confidence bar wrapper: `padding: '0 14px', marginTop: 10`
- Confidence bar track: `height: 3, borderRadius: 2, backgroundColor: N100`
- Confidence bar fill: `height: '100%', borderRadius: 2, backgroundColor: FLOW_PURPLE, width: '78%'`
- App chips wrapper: `padding: '8px 14px 0', display: 'flex', gap: 6, flexWrap: 'wrap'`
- Chip: `fontSize: 11, padding: '3px 8px', borderRadius: 4, backgroundColor: N50, border: '0.5px solid ${N200}', color: N500`
- See context link: `padding: '8px 14px 0', fontSize: 12, color: N400, cursor: 'pointer', display: 'block'`
- Actions wrapper: `padding: '10px 14px 0', display: 'flex', gap: 6`
- Switch button: `flex: 1, height: 36, borderRadius: 8, border: 'none', backgroundColor: FLOW_PURPLE, color: N0, fontSize: 13, fontWeight: 600, cursor: 'pointer'`
- Switch hover: `backgroundColor: '#5849e0'`
- Snooze/Dismiss buttons: `height: 36, padding: '0 12px', borderRadius: 8, border: '0.5px solid ${N200}', backgroundColor: N0, color: N500, fontSize: 13, cursor: 'pointer'`
- Wrong prediction link: `padding: '8px 14px 12px', fontSize: 11, color: N400, cursor: 'pointer', display: 'block'`

### Actions and what they do
- **Switch** → calls `onSwitch()` — card disappears, sidebar switching state fires
- **Snooze** → calls `onSnooze()` — card disappears for 5 min, reappears as base card
- **Dismiss** → calls `onDismiss()` — `cardState` transitions to `'dismissed'`
- **See context →** → calls `onSeeContext()` — sidebar opens alongside card, card stays in place
- **Wrong prediction?** → calls `onWrongPrediction()` — `cardState` transitions to `'wrongPrediction'`

---

## State 1 — Dismissed (pill)

**Why a pill, not a fade:** Dismiss means "not now", not "never". The pill keeps the event present in peripheral vision without demanding attention. A fade-out would make the event feel gone — but the meeting still exists.

### Anatomy
```
                    ┌──────────────────────────────┐
                    │ ● Design Review · 2:00 PM    │  ← pill
                    └──────────────────────────────┘
```

### Exact styles
- Pill: `display: 'inline-flex', alignItems: 'center', gap: 6, padding: '6px 12px', borderRadius: 100, backgroundColor: N0, border: '0.5px solid ${N200}', boxShadow: '0 2px 8px rgba(0,0,0,0.08)'`
- Purple dot: `width: 6, height: 6, borderRadius: '50%', backgroundColor: FLOW_PURPLE, flexShrink: 0`
- Text: `fontSize: 12, color: N500, fontFamily: FONT`

### Behavior
- Tap/click pill → calls `onReExpand()` → `cardState` back to `'base'`
- Pill stays until: Recovery fires (cardState → `'recovery'`), or meeting time passes (cardState → null)
- **No animation needed for V1** — instant state transition is fine

---

## State 2 — Recovery card

**Why this exists:** One quiet second chance. User dismissed the card 7 min ago. Meeting is now 5 min away. Flow gives one more look — acknowledging the earlier dismiss without judgment. If this is also dismissed, Flow is done for this event.

**Why no Snooze:** 5 min is not enough time to snooze and have it be meaningful. Snooze only makes sense when there's 10+ min left.

**Why no confidence bar:** The card already made its case with the confidence bar earlier. Repeating it on the recovery card would feel like the system is arguing with the user.

**Why no "Wrong prediction?":** If the prediction is wrong, the user would have tapped "Wrong prediction?" on the base card. The recovery card is only for users who dismissed — they accepted the prediction was correct, they just didn't want to switch yet.

### Anatomy
```
┌─────────────────────────────────────────┐
│ ● you dismissed this earlier            │  ← inline label (small, muted, sentence case)
├─────────────────────────────────────────┤  ← 0.5px divider
│ Design Review                           │  ← meeting name
│ Starts in 5 min · Figma, Notion         │  ← time + apps inline (no chips)
│                                         │
│ See context →                           │  ← muted text link (same as base card)
│                                         │
│ [   Switch now   ]  [Dismiss]           │  ← two buttons only
└─────────────────────────────────────────┘
```

### Key style differences from base card
- Header row: dot + label inline on same line — `display: 'flex', alignItems: 'center', gap: 6`
- Label text: `fontSize: 11, color: N400, fontWeight: 400` — NOT bold, NOT uppercase
- No confidence bar — omit entirely
- No app chips — apps shown inline in subtitle text instead
- No Snooze button — only Switch now + Dismiss
- No "Wrong prediction?" link

### Actions
- **Switch now** → calls `onSwitch()`
- **Dismiss** → calls `onDismiss()` → `cardState` → null (permanent, no more recovery)
- **See context →** → calls `onSeeContext()` — same sidebar behavior as base card

---

## State 3 — Back-to-back (info only)

**Why no Switch button:** Meeting is in < 5 min. Switching contexts takes ~8 seconds of app loading, but the user would then only have a few minutes in the new context before the meeting starts — not enough time to benefit. Offering Switch when there's no real time is a broken promise. Flow is smart enough not to offer what it can't deliver.

**Why gray dot instead of purple:** Purple signals "action available". Gray signals "information only". The color change is the fastest possible communication of intent — before the user reads a single word.

**Why "Got it" instead of "Dismiss":** "Dismiss" implies the user is rejecting the card. "Got it" is acknowledgement. The card did its job (user now knows about the meeting) — the user confirms receipt, not rejection.

### Anatomy
```
┌─────────────────────────────────────────┐
│ ○ coming up                             │  ← gray dot + label (no divider)
├─────────────────────────────────────────┤
│ Client Sync                             │
│ Starts in 4 min                         │
│                                         │
│ [            Got it             ]       │  ← full-width ghost button
└─────────────────────────────────────────┘
```

### Key style differences
- Dot color: `N400` (gray) — not FLOW_PURPLE
- Label: "coming up" — sentence case, small, muted
- No confidence bar
- No app chips
- No "See context →"
- No "Wrong prediction?"
- No Switch, no Snooze
- Single full-width button: `width: '100%', backgroundColor: N0, border: '0.5px solid ${N200}', color: N500`

### Actions
- **Got it** → calls `onGotIt()` → `cardState` → null

---

## State 4 — Wrong prediction feedback

**Why no configuration on the card:** The notification surface is for fast decisions made in seconds. Asking a mid-work user to stop and configure which apps belong to which context on a small card is exactly the kind of context-disrupting task Flow exists to eliminate. Configuration belongs in Dashboard → Contexts → Edit, when the user has time. The card just captures the signal that something was wrong.

**The 1-second "Thanks, noted" moment matters:** It closes the interaction loop. The user tapped something and the system acknowledged it — without opening a new surface, without asking a follow-up question. The signal is logged, the card is gone. Done.

### Anatomy — transitional state
```
              ┌───────────────────────────────┐
              │ ✓  Thanks, noted              │  ← pill with checkmark
              └───────────────────────────────┘
```

This state auto-dismisses after 1 second. Use `useEffect` with `setTimeout`.

### Implementation
```jsx
function StateWrongPrediction({ onComplete }) {
  React.useEffect(() => {
    const timer = setTimeout(() => onComplete(), 1000);
    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <div style={{
      display: 'inline-flex', alignItems: 'center', gap: 8,
      padding: '6px 14px', borderRadius: 100,
      backgroundColor: N0, border: `0.5px solid ${N200}`,
      boxShadow: '0 2px 8px rgba(0,0,0,0.08)',
    }}>
      {/* Checkmark — simple SVG */}
      <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
        <path d="M2 7l3.5 3.5L12 3.5" stroke={N400} strokeWidth="1.8"
          strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      <span style={{ fontSize: 12, color: N500, fontFamily: FONT }}>Thanks, noted</span>
    </div>
  );
}
```

`onComplete` → `cardState` → null

---

## State 5 — Cancelled

**Why three sub-cases matter:**
1. **Card currently visible** → card updates in place (don't create a new notification — just swap the content)
2. **Pill visible** → pill disappears silently (user already dismissed, no meeting anymore, nothing to show)
3. **Card not shown yet** → nothing happens (Flow was waiting for the 12-min trigger; meeting cancelled before that)

**Why "No action needed":** There is genuinely nothing to do. The card's only job is to inform. "No action needed" closes the mental loop immediately — user doesn't have to wonder if they should do something.

**Why no purple:** Purple means "action available". This card requires no action. The absence of purple is intentional visual communication.

### Anatomy
```
┌─────────────────────────────────────────┐
│ 📅✕ meeting cancelled                   │  ← icon + label inline (no divider)
├─────────────────────────────────────────┤
│ Design Review was cancelled             │
│ No action needed                        │
│                                         │
│ [           Dismiss             ]       │  ← full-width ghost button
└─────────────────────────────────────────┘
```

### Key style differences
- No purple anywhere — no dot, no bar, no button color
- Calendar-X icon: use a simple SVG inline, `stroke: N400`
- Label: "meeting cancelled" — sentence case, small, muted, inline with icon
- No confidence bar, no app chips, no "See context →", no "Wrong prediction?"
- Full-width Dismiss button: same ghost style as back-to-back "Got it"

### Actions
- **Dismiss** → calls `onDismiss()` → `cardState` → null

---

## Sidebar connection — how it wires up

The "See context →" link on the base card and recovery card calls `onSeeContext()`. This is the bridge between the notification card and the sidebar component.

### In App.jsx — state needed
```jsx
const [cardState, setCardState] = React.useState('base');
const [sidebarOpen, setSidebarOpen] = React.useState(false);
const [sidebarExpanded, setSidebarExpanded] = React.useState(false);
```

### The connection
```jsx
// onSeeContext handler in App.jsx
function handleSeeContext() {
  setSidebarOpen(true);
  setSidebarExpanded(true);
  // Card stays in place — do NOT change cardState here
  // Sidebar opens alongside, showing the active context preview
}
```

### After Switch
```jsx
function handleSwitch() {
  setCardState(null);           // card disappears
  setSidebarSwitching(true);    // sidebar switching state fires
  // After switch animation completes (~2s):
  // setSidebarSwitching(false)
  // setSidebarState('active') with new context
}
```

### Key rule
**Before the user acts on the card, the sidebar shows nothing special.** No "prediction pending" indicator in the sidebar. The card is the only communication surface while the decision is pending. After Switch, the sidebar takes over. This keeps the two surfaces from fighting each other.

---

## Scenario nav integration

The existing app has a `ScenarioNav` component for navigating between scenarios. Add these scenario triggers:

```
Scenario 3a — Dismissal:         cardState = 'dismissed'
Scenario 3b — Recovery:          cardState = 'recovery'
Scenario 7  — Back-to-back:      cardState = 'backToBack'
Scenario 10 — Cancelled:         cardState = 'cancelled'
Scenario 14 — Wrong prediction:  cardState = 'wrongPrediction'
```

These map directly to the scenario numbers in the master brainstorm.

---

## What NOT to build in this pass

- No snooze timer logic (just hide and re-show manually via ScenarioNav for demo)
- No real calendar API connection
- No animation between states beyond the existing 150ms transitions
- No localStorage persistence of dismissed state
- The "See context →" sidebar connection is wired with a prop — actual sidebar content is handled by the existing FlowSidebar component, not this component

---

## Reference images

All six reference images are in the project folder. Filenames follow this pattern (update with actual filenames once added):
- `notification-base.png` — State 0 base card
- `notification-dismissed.png` — State 1 dismissed pill
- `notification-recovery.png` — State 2 recovery card
- `notification-backtoback.png` — State 3 back-to-back
- `notification-wrongprediction.png` — State 4 wrong prediction
- `notification-cancelled.png` — State 5 cancelled

---

*Last updated: May 2026 · Phase 1 notification cards · Flow — Windows 11 AI Workspace Intelligence*
*Author: Tanishq Sardar*
