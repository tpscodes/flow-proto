# Fluent 2 Web — Component Reference

> Extracted from `src/fluent-tokens/` source files + Fluent 2 Web (`@fluentui/react-components`) specs.
> Use this file as the single source of truth. All values are hardcoded — no `tokens.*` or CSS variables.

---

## Design Token Quick Reference

### Border Radius
```
borderRadiusNone    → 0
borderRadiusSmall   → 2px
borderRadiusMedium  → 4px   ← default for most controls
borderRadiusLarge   → 6px
borderRadiusXLarge  → 8px   ← cards, dialogs
borderRadius2XLarge → 12px
borderRadius3XLarge → 16px
borderRadius4XLarge → 24px
borderRadius5XLarge → 32px
borderRadius6XLarge → 40px
borderRadiusCircular→ 10000px  ← badges, avatars, pills
```

### Spacing
```
spacingHorizontalNone   → 0
spacingHorizontalXXS    → 2px
spacingHorizontalXS     → 4px
spacingHorizontalSNudge → 6px
spacingHorizontalS      → 8px
spacingHorizontalMNudge → 10px
spacingHorizontalM      → 12px
spacingHorizontalL      → 16px
spacingHorizontalXL     → 20px
spacingHorizontalXXL    → 24px
spacingHorizontalXXXL   → 32px

(Vertical spacings are identical values with spacingVertical* prefix)
```

### Typography
```
fontFamilyBase     → "'Segoe UI', 'Segoe UI Web (West European)', -apple-system, BlinkMacSystemFont, Roboto, 'Helvetica Neue', sans-serif"
fontFamilyMonospace→ "Consolas, 'Courier New', Courier, monospace"
fontFamilyNumeric  → "Bahnschrift, 'Segoe UI', ..."

Font Sizes:
  fontSizeBase100 → 10px  (lineHeight 14px)
  fontSizeBase200 → 12px  (lineHeight 16px)
  fontSizeBase300 → 14px  (lineHeight 20px)  ← body default
  fontSizeBase400 → 16px  (lineHeight 22px)
  fontSizeBase500 → 20px  (lineHeight 28px)
  fontSizeBase600 → 24px  (lineHeight 32px)
  fontSizeHero700 → 28px  (lineHeight 36px)
  fontSizeHero800 → 32px  (lineHeight 40px)
  fontSizeHero900 → 40px  (lineHeight 52px)
  fontSizeHero1000→ 68px  (lineHeight 92px)

Font Weights:
  fontWeightRegular  → 400
  fontWeightMedium   → 500
  fontWeightSemibold → 600
  fontWeightBold     → 700
```

### Duration (Animation)
```
durationUltraFast → 50ms
durationFaster    → 100ms
durationFast      → 150ms   ← hover states
durationNormal    → 200ms   ← most transitions
durationGentle    → 250ms
durationSlow      → 300ms   ← enter/exit animations
durationSlower    → 400ms
durationUltraSlow → 500ms
```

### Stroke Widths
```
strokeWidthThin     → 1px   ← default borders
strokeWidthThick    → 2px   ← focus indicators
strokeWidthThicker  → 3px
strokeWidthThickest → 4px
```

### Shadows
```
shadow4  → '0 2px 4px rgba(0,0,0,.14), 0 0 2px rgba(0,0,0,.12)'    ← dropdowns, tooltips
shadow8  → '0 4px 8px rgba(0,0,0,.14), 0 0 2px rgba(0,0,0,.12)'
shadow16 → '0 8px 16px rgba(0,0,0,.14), 0 0 2px rgba(0,0,0,.12)'   ← cards, panels
shadow28 → '0 14px 28px rgba(0,0,0,.24), 0 0 8px rgba(0,0,0,.2)'   ← dialogs
shadow64 → '0 32px 64px rgba(0,0,0,.24), 0 0 8px rgba(0,0,0,.2)'   ← full-screen overlays
```

### Brand Colors (Web — blues)
```
brand10  → #061724    brand80  → #0f6cbd   (primary action)
brand20  → #082338    brand90  → #2886de
brand30  → #0a2e4a    brand100 → #479ef5
brand40  → #0c3b5e    brand110 → #62abf5
brand50  → #0e4775    brand120 → #77b7f7
brand60  → #0f548c    brand130 → #96c6fa
brand70  → #115ea3    brand140 → #b4d6fa
                      brand150 → #cfe4fa
                      brand160 → #ebf3fc
```

### Neutral Greys (light mode semantic mapping)
```
Grey 14 (#242424) → colorNeutralForeground1              (primary text) ⚠️ NOT #141414
Grey 26 (#424242) → colorNeutralForeground2              (secondary text / body text)
Grey 38 (#616161) → colorNeutralForeground3              (metadata / subtext)
Grey 44 (#707070) → colorNeutralForeground4              (tertiary / placeholder)
Grey 74 (#bdbdbd) → colorNeutralForegroundDisabled       (disabled text & icons)
Grey 80 (#c7c7c7) → colorNeutralStroke1Hover             (hovered border)
Grey 70 (#b3b3b3) → colorNeutralStroke1Pressed           (pressed border)
Grey 74 (#bdbdbd) → colorNeutralStroke1Selected          (selected border)
Grey 82 (#d1d1d1) → colorNeutralStroke1                  (default border — inputs, outline cards)
Grey 88 (#e0e0e0) → colorNeutralStrokeDisabled / colorNeutralStroke2
Grey 92 (#ebebeb) → colorNeutralStroke3 / subtle divider
Grey 94 (#f0f0f0) → colorNeutralBackground4 / NeutralBackgroundDisabled
Grey 96 (#f5f5f5) → colorNeutralBackground3              (FilledDarker input bg)
Grey 98 (#fafafa) → colorNeutralBackground2              (card Filled-Alt bg)
       #ffffff    → colorNeutralBackground1              (canvas / card Filled bg)
```

---

## 1. Button

### Sizes
| Size   | Height | Padding (H) | Font size | Line height | Border radius | Min width |
|--------|--------|-------------|-----------|-------------|---------------|-----------|
| Small  | 24px   | 8px         | 12px      | 16px        | 4px           | 64px      |
| Medium | 32px   | 12px        | 14px      | 20px        | 4px           | 96px      |
| Large  | 40px   | 16px        | 16px      | 22px        | 4px           | 96px      |

Icon gap inside button: 4px (small), 6px (medium), 8px (large)
Icon sizes: 16px (small), 20px (medium), 24px (large)

### Appearances

#### Primary
```js
{
  backgroundColor: '#0f6cbd',       // brand80 (Fluent 2 Web brand primary)
  color: '#ffffff',
  border: 'none',
  borderRadius: '4px',
  // Hover
  backgroundColor_hover: '#115ea3', // brand70
  // Pressed
  backgroundColor_pressed: '#0c3b5e', // brand40
  // Disabled
  backgroundColor_disabled: '#f0f0f0',  // NeutralBackgroundDisabled
  color_disabled: '#bdbdbd',            // NeutralForegroundDisabled
}
```

#### Outline (Default / Secondary)
```js
{
  backgroundColor: '#ffffff',        // white at rest — NOT transparent
  color: '#242424',                  // NeutralForeground1 — NOT brand blue
  border: '1px solid #d1d1d1',      // NeutralStroke1 — NOT brand blue
  borderRadius: '4px',
  // Hover
  backgroundColor_hover: '#f5f5f5',  // grey96
  border_hover: '1px solid #c7c7c7', // NeutralStroke1Hover
  // Pressed
  backgroundColor_pressed: '#e0e0e0',
  border_pressed: '1px solid #b3b3b3', // NeutralStroke1Pressed
  // Disabled
  backgroundColor_disabled: '#f0f0f0',
  border_disabled: '1px solid #e0e0e0',
  color_disabled: '#bdbdbd',          // NeutralForegroundDisabled
}
```

#### Subtle
```js
{
  backgroundColor: 'transparent',
  color: '#242424',                  // NeutralForeground1
  border: 'none',
  borderRadius: '4px',
  // Hover
  backgroundColor_hover: '#f5f5f5',
  // Pressed
  backgroundColor_pressed: '#e0e0e0',
  // Disabled
  color_disabled: '#bdbdbd',
}
```

#### Transparent
```js
{
  backgroundColor: 'transparent',
  color: '#242424',                  // NeutralForeground1 at rest
  border: 'none',
  borderRadius: '4px',
  // Hover — text changes to brand (no bg change)
  color_hover: '#0f6cbd',           // BrandForeground1 (brand80)
  // Pressed
  color_pressed: '#115ea3',         // BrandForeground2 (brand70)
  // Disabled
  color_disabled: '#bdbdbd',
}
```

### Full inline style — Medium Primary button
```js
const buttonStyle = {
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  gap: '6px',
  height: '32px',
  padding: '0 12px',
  minWidth: '96px',
  backgroundColor: '#0f6cbd',   // Fluent 2 Web brand80
  color: '#ffffff',
  border: 'none',
  borderRadius: '4px',
  fontSize: '14px',
  fontWeight: 600,
  lineHeight: '20px',
  fontFamily: "'Segoe UI', sans-serif",
  cursor: 'pointer',
  userSelect: 'none',
  transition: 'background-color 150ms',
}
// Hover: backgroundColor → '#115ea3'  (brand70)
// Pressed: backgroundColor → '#0c3b5e' (brand40)
```

---

## 1a. Split Button

> ⚠️ Values from Figma sparse metadata (node 9026-1317). Sizes derived from frame dimensions.

Split Button is two button parts side-by-side sharing one border-radius container: a **primary action** button and a **chevron/dropdown trigger** button, separated by a 1px vertical divider.

### Structure
```
[ Primary action label/icon ] [ ║ ] [ ↓ chevron ]
└──────── main area ─────────┘ div └── 24px wide ─┘
         (width: auto)             (fixed, all sizes)
```

### Sizes
| Size   | Total height | Main area         | Chevron area |
|--------|-------------|-------------------|--------------|
| Small  | 24px        | same as small btn | 24×24px      |
| Medium | 32px        | same as medium btn| 24×32px      |
| Large  | 40px        | same as large btn | 24×40px      |

"Icon only" total widths (main icon-only + 24px chevron):
- Small: 48px | Medium: 56px | Large: 64px

### Colors — follow the same appearance as Button
Primary appearance split button: main btn = #0f6cbd, chevron btn = #115ea3 bg
Outline (default) split button: both parts use #ffffff bg, #d1d1d1 border

### Full inline style
```js
// Outer wrapper — single border-radius container
const splitButtonStyle = {
  display: 'inline-flex',
  alignItems: 'stretch',
  borderRadius: '4px',
  overflow: 'hidden',
  border: '1px solid #d1d1d1',  // for Outline appearance
}

// Main action part
const mainPartStyle = {
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  gap: '6px',
  height: '32px',          // size-matched
  padding: '0 12px',
  backgroundColor: '#ffffff',
  color: '#242424',
  border: 'none',
  fontSize: '14px',
  fontWeight: 600,
  cursor: 'pointer',
}

// Divider between parts
const dividerStyle = {
  width: '1px',
  backgroundColor: '#d1d1d1', // NeutralStroke1
  flexShrink: 0,
}

// Chevron trigger part (fixed 24px wide)
const chevronPartStyle = {
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  width: '24px',
  height: '32px',
  backgroundColor: '#ffffff',
  border: 'none',
  cursor: 'pointer',
}
```

---

## 1b. Menu Button

> Values inferred from Fluent 2 Web docs + sparse metadata (node 9026-2959).

Menu Button looks like a regular button but has a **chevron icon built into the label row**. It is a single click target that opens a dropdown menu.

### Key difference from regular Button
- Regular button: `[icon] label`
- Menu button: `[icon] label [chevron ↓]`
- Single click target (no split)
- Width = auto (grows to fit label + chevron)

### Sizing — same as Button
Same heights (24/32/40px), same padding, same font sizes.
Chevron icon size matches the button's icon size (16/20/24px).

### Full inline style — Medium Outline Menu Button
```js
const menuButtonStyle = {
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  gap: '6px',
  height: '32px',
  padding: '0 12px',
  backgroundColor: '#ffffff',
  color: '#242424',
  border: '1px solid #d1d1d1',
  borderRadius: '4px',
  fontSize: '14px',
  fontWeight: 600,
  lineHeight: '20px',
  cursor: 'pointer',
}
// Layout: [leading icon (optional)] [label] [ChevronDown 20px icon]
// Gap between all elements: 6px
// Hover: backgroundColor '#f5f5f5', border '1px solid #c7c7c7'
// Pressed: backgroundColor '#e0e0e0', border '1px solid #b3b3b3'
```

---

## 1c. Compound Button

> ⚠️ Values from Figma export (nodes 9026-3548, 9026-2278). Typography confirmed; heights approximate.

Compound Button has **two lines of text**: a bold title and a lighter description underneath. Used for high-value actions that need explanation.

### Structure
```
┌──────────────────────────────────────┐
│  [icon]  Title text (bold)           │
│          Description text (regular)  │
└──────────────────────────────────────┘
```

### Typography
```js
// Title (primary label)
{ fontSize: '14px', fontWeight: 600, lineHeight: '20px', color: '#242424' }

// Description (secondary label)
{ fontSize: '12px', fontWeight: 400, lineHeight: '16px', color: '#616161' }  // NeutralForeground3
```

### Sizes
| Size   | Approx height | Icon size | V-padding | H-padding |
|--------|--------------|-----------|-----------|-----------|
| Small  | ~48px        | 20px      | 8px       | 8px       |
| Medium | ~56px        | 24px      | 12px      | 12px      |
| Large  | ~64px        | 40px      | 12px      | 16px      |

### Appearances — same colors as Button
Primary: `#0f6cbd` bg, white text (title + description both white)
Outline (default): `#ffffff` bg, `#d1d1d1` border, `#242424` title, `#616161` description

### Full inline style — Medium Primary Compound Button
```js
const compoundButtonStyle = {
  display: 'inline-flex',
  alignItems: 'center',
  gap: '12px',
  padding: '12px',
  backgroundColor: '#0f6cbd',   // Primary appearance
  color: '#ffffff',
  border: 'none',
  borderRadius: '4px',
  cursor: 'pointer',
  textAlign: 'left',
  minWidth: '160px',
}

const iconWrapperStyle = {
  width: '24px',
  height: '24px',
  flexShrink: 0,
}

const textBlockStyle = {
  display: 'flex',
  flexDirection: 'column',
  gap: '2px',
}

const titleStyle = {
  fontSize: '14px',
  fontWeight: 600,
  lineHeight: '20px',
  color: '#ffffff',  // white for Primary; #242424 for Outline
}

const descriptionStyle = {
  fontSize: '12px',
  fontWeight: 400,
  lineHeight: '16px',
  color: 'rgba(255,255,255,0.8)',  // slightly dimmer for Primary; #616161 for Outline
}
// Hover: backgroundColor '#115ea3' (Primary), '#f5f5f5' + border '#c7c7c7' (Outline)
// Pressed: backgroundColor '#0c3b5e' (Primary), '#e0e0e0' (Outline)
// Disabled: backgroundColor '#f0f0f0', titleColor '#bdbdbd', descColor '#bdbdbd'
```

---

## 2. Card

> ⚠️ Values verified from Figma JSX export (nodes 9230-4927, 9230-4878, 9230-4897, 9230-4889, 9230-4902)

### ⚠️ Critical correction: Border radius is 4px NOT 8px
Fluent 2 Card uses `borderRadius: 4` (borderRadiusMedium). The border is CSS `outline` with `outlineOffset: '-1px'` (inset), NOT `border` — so it does not affect layout.

### Structure — 4 named slots
```
Card (flex column, overflow hidden, borderRadius 4px)
├── CardHeader  (padding: 12px all sides)
├── CardBody    (paddingBottom: 12, paddingLeft: 12, paddingRight: 12)
├── CardFooter  (paddingBottom: 12, paddingLeft: 12, paddingRight: 12)
└── CardMedia   (no padding — image goes edge-to-edge)
```
Standard card width: **320px**

### Shadow values
```
shadow4 → '0px 0px 2px rgba(0,0,0,.12), 0px 2px 4px rgba(0,0,0,.14)'   ← rest, pressed, selected
shadow8 → '0px 0px 2px rgba(0,0,0,.12), 0px 4px 8px rgba(0,0,0,.14)'   ← hover (elevation increase)
```

### 4 Appearances × 5 Interactive States

#### Filled (white base)
| State    | Background | Shadow  | Outline                         |
|----------|------------|---------|---------------------------------|
| Rest     | `#ffffff`  | shadow4 | transparent (none visible)      |
| Hover    | `#f5f5f5`  | shadow8 | transparent                     |
| Pressed  | `#e0e0e0`  | shadow4 | transparent                     |
| Selected | `#ebebeb`  | shadow4 | `1px solid #bdbdbd` (inset)     |
| Disabled | `#f0f0f0`  | shadow4 | transparent                     |

#### Filled-Alt (off-white base)
| State    | Background | Shadow  | Outline                         |
|----------|------------|---------|---------------------------------|
| Rest     | `#fafafa`  | shadow4 | transparent                     |
| Hover    | `#f0f0f0`  | shadow8 | transparent                     |
| Pressed  | `#dbdbdb`  | shadow4 | transparent                     |
| Selected | `#e6e6e6`  | shadow4 | `1px solid #bdbdbd` (inset)     |
| Disabled | `#f0f0f0`  | shadow4 | transparent                     |

#### Outline (transparent bg + visible border)
| State    | Background  | Shadow | Outline                          |
|----------|-------------|--------|----------------------------------|
| Rest     | transparent | none   | `1px solid #d1d1d1` (inset)      |
| Hover    | transparent | none   | `1px solid #c7c7c7` (inset)      |
| Pressed  | transparent | none   | `1px solid #b3b3b3` (inset)      |
| Selected | transparent | none   | `1px solid #bdbdbd` (inset)      |
| Disabled | transparent | none   | `1px solid #e0e0e0` (inset)      |

#### Subtle (transparent bg, shadow at rest only)
| State    | Background  | Shadow  | Outline                         |
|----------|-------------|---------|----------------------------------|
| Rest     | transparent | shadow4 | transparent                     |
| Hover    | `#f5f5f5`   | none    | transparent                     |
| Pressed  | `#e0e0e0`   | none    | transparent                     |
| Selected | `#ebebeb`   | none    | `1px solid #bdbdbd` (inset)     |
| Disabled | `#f0f0f0`   | none    | transparent                     |

### Full inline style — Filled card (React, inline styles)
```js
const cardStyle = {
  width: '320px',
  backgroundColor: '#ffffff',          // Filled rest — change per appearance/state
  borderRadius: '4px',                 // ← 4px, NOT 8px
  outline: '1px solid rgba(255,255,255,0)',  // transparent at rest; visible states below
  outlineOffset: '-1px',               // inset so it doesn't affect layout
  overflow: 'hidden',
  boxShadow: '0px 0px 2px rgba(0,0,0,.12), 0px 2px 4px rgba(0,0,0,.14)', // shadow4
  display: 'flex',
  flexDirection: 'column',
  fontFamily: "'Segoe UI', sans-serif",
}
// Hover:    backgroundColor '#f5f5f5', boxShadow shadow8
// Pressed:  backgroundColor '#e0e0e0'
// Selected: backgroundColor '#ebebeb', outline '1px solid #bdbdbd'
// Disabled: backgroundColor '#f0f0f0', text '#bdbdbd'
```

### CardHeader slot
```js
// Outer wrapper
{ alignSelf: 'stretch', padding: '12px', display: 'flex', flexDirection: 'column', gap: '10px' }

// Inner row (icon + title + action button)
{ display: 'flex', alignItems: 'center', gap: '12px' }

// Product icon area: 32×32px
// Title text
{ fontSize: '14px', fontWeight: 600, lineHeight: '20px', color: '#242424' }
// Metadata / subtext
{ fontSize: '12px', fontWeight: 400, lineHeight: '16px', color: '#616161' }
// Quick action button (transparent, icon-only, right-aligned)
{ padding: '6px', borderRadius: '4px', backgroundColor: 'transparent' }
// Quick action icon: 20×20px
```

### CardBody slot
```js
// Wrapper
{ alignSelf: 'stretch', paddingBottom: '12px', paddingLeft: '12px', paddingRight: '12px', display: 'flex', flexDirection: 'column' }
// Inner row (icon + text)
{ display: 'flex', alignItems: 'center', gap: '12px' }
// Body text
{ fontSize: '12px', fontWeight: 400, lineHeight: '16px', color: '#424242' }
```

### CardFooter slot
```js
// Wrapper
{ alignSelf: 'stretch', paddingBottom: '12px', paddingLeft: '12px', paddingRight: '12px', display: 'flex', alignItems: 'center' }
// Gap between buttons: 12px
```

### CardMedia slot (image/media area)
```js
// No padding — renders edge-to-edge within card overflow:hidden
// Standard aspect ratios (for 320px card):
// 16:9 → 320×180px  (or 300×169 as shown in Figma)
// 4:3  → 320×240px  (or 300×225 as shown in Figma)
// Media placed ABOVE header (top of card) or BELOW header (middle)
{ alignSelf: 'stretch', position: 'relative' }
```

### Disabled state
```js
// Card bg:   #f0f0f0  (NeutralBackgroundDisabled)
// All text:  #bdbdbd  (NeutralForegroundDisabled)
// Icon:      opacity 0.8 on icon container
// Primary button disabled: bg #f0f0f0, text #bdbdbd, no border
// Outline button disabled: bg #f0f0f0, border '1px solid #e0e0e0', text #bdbdbd
```

---

## 3. Input (TextField)

> ⚠️ Values verified from Figma CSS export (file WJlecvUofhxzU5l862b2Ic, nodes 9115-8452 and 9115-10342)

### Sizes
| Size   | Height | H-padding (iconTextStack) | Icon size | Font size | Line height |
|--------|--------|---------------------------|-----------|-----------|-------------|
| Small  | 24px   | 6px                       | 16×16px   | 12px      | 16px        |
| Medium | 32px   | 10px                      | 20×20px   | 14px      | 20px        |
| Large  | 40px   | 12px                      | 24×24px   | 16px      | 22px        |

Border radius: **4px** on all appearances.  
Placeholder / default text color: **`#707070`** (grey44)

### 4 Appearances

#### Outline (default — full box border)
| State    | Background | Border                   | Bottom indicator            |
|----------|------------|--------------------------|-----------------------------|
| Rest     | `#ffffff`  | `1px solid #d1d1d1`      | —                           |
| Hover    | `#ffffff`  | `1px solid #c7c7c7`      | —                           |
| Pressed  | `#ffffff`  | `1px solid #b3b3b3`      | `2px solid #4d4d4d` overlay |
| Focus    | `#ffffff`  | `1px solid #d1d1d1`      | `2px solid #0f6cbd` (bottom, radius 0 0 4px 4px) |
| Error    | `#ffffff`  | `1px solid #c50f1f`      | —                           |
| Disabled | transparent| `1px solid #e0e0e0`      | text: `#bdbdbd`             |
| Readonly | transparent| `1px solid #e0e0e0`      | text: `#242424`             |

#### Filled Darker (grey background)
| State    | Background | Border                   | Bottom indicator            |
|----------|------------|--------------------------|-----------------------------|
| Rest     | `#f5f5f5`  | none                     | —                           |
| Hover    | `#f5f5f5`  | none                     | —                           |
| Pressed  | `#f5f5f5`  | none                     | `2px` full-width overlay    |
| Focus    | `#f5f5f5`  | none                     | `2px solid #0f6cbd`         |
| Error    | `#f5f5f5`  | `1px solid #c50f1f`      | —                           |
| Disabled | transparent| `1px solid #e0e0e0`      | text: `#bdbdbd`             |
| Readonly | transparent| `1px solid #e0e0e0`      | text: `#242424`             |

#### Filled Lighter (white background, no outer border at rest)
| State    | Background | Border                   | Bottom indicator            |
|----------|------------|--------------------------|-----------------------------|
| Rest     | `#ffffff`  | none                     | —                           |
| Hover    | `#ffffff`  | none                     | —                           |
| Pressed  | `#ffffff`  | none                     | `2px` full-width overlay    |
| Focus    | `#ffffff`  | none                     | `2px solid #0f6cbd`         |
| Error    | `#ffffff`  | `1px solid #c50f1f`      | —                           |
| Disabled | transparent| `1px solid #e0e0e0`      | text: `#bdbdbd`             |
| Readonly | transparent| `1px solid #e0e0e0`      | text: `#242424`             |

#### Underline (bottom border only, no sides/top)
| State    | Background   | Bottom line              |
|----------|--------------|--------------------------|
| Rest     | transparent  | `1px solid #616161`      |
| Hover    | transparent  | `1px solid #575757`      |
| Pressed  | transparent  | `2px solid #4d4d4d` (radius 1px) |
| Focus    | transparent  | `2px solid #0f6cbd` (radius 1px) |
| Error    | transparent  | `1px solid #c50f1f`      |
| Disabled | transparent  | `1px solid #e0e0e0` · text `#bdbdbd` |
| Readonly | transparent  | `1px solid #e0e0e0` · text `#242424` |

### Focus indicator detail
```js
// Absolute-positioned overlay div at bottom of input
{
  position: 'absolute',
  right: 0, bottom: 0, left: 0,
  height: '2px',
  borderRadius: '0 0 4px 4px',    // outline/filled
  // borderRadius: '1px',          // underline style
  backgroundColor: '#0f6cbd',     // brand80 — NOT #0078d4
  zIndex: 1,
}
```

### Full inline style — Medium Outline input (React, inline styles)
```js
// Wrapper (position: relative so focus bar can be absolute)
const wrapperStyle = {
  position: 'relative',
  borderRadius: '4px',
  border: '1px solid #d1d1d1',
  backgroundColor: '#ffffff',
  display: 'flex',
  alignItems: 'center',
  overflow: 'hidden',
}

// Inner input element
const inputStyle = {
  height: '32px',
  flex: 1,
  padding: '6px 2px',
  paddingLeft: '10px',   // iconTextStack padding-left
  border: 'none',
  outline: 'none',
  fontSize: '14px',
  lineHeight: '20px',
  fontFamily: "'Segoe UI', sans-serif",
  color: '#242424',              // NeutralForeground1 ⚠️ NOT #141414
  backgroundColor: 'transparent',
}

// Focus bar (shown on focus, hidden otherwise)
const focusBarStyle = {
  position: 'absolute',
  right: 0, bottom: 0, left: 0,
  height: '2px',
  borderRadius: '0 0 4px 4px',
  backgroundColor: '#0f6cbd',
}
```

### Error color
```
Error border / underline: #c50f1f   (cranberry.primary — NOT #d13438 red.primary)
```

### Label (above input)
```js
{
  fontSize: '12px',
  fontWeight: 400,
  color: '#424242',
  marginBottom: '4px',
  display: 'block',
}
```

---

## 4. Badge

> ⚠️ Values verified from Figma JSX export (nodes 9202-10100 and 9329-22680)

### ⚠️ Critical correction: Border radius is 4px NOT circular
Badges use `borderRadius: 4` (borderRadiusMedium) — they are rounded rectangles, NOT pills.
Only Presence Badge uses `borderRadius: 9999` (circular).

### Sizes
| Size        | Height | Min-W | H-padding | Icon size | Font size | Line height |
|-------------|--------|-------|-----------|-----------|-----------|-------------|
| Extra-large | 32px   | 32px  | 6px       | 16px      | 12px      | 16px        |
| Large       | 24px   | 24px  | 4px       | 12px      | 12px      | 16px        |
| Medium      | 20px   | 20px  | 4px       | 8px       | 10px      | 14px        |
| Small       | 16px   | 16px  | 2px       | 8px       | 10px      | 14px        |

Font weight: **600** (semibold) for all sizes.
Inner icon wrapper padding: 2px.
Text inner padding: paddingLeft/Right 2px, paddingBottom 1px (XL/L) or 0.5px (M/S).
Gap between icon and text: 2px.

### 4 Appearances × 7 Color Variants

#### Filled (solid background)
| Color     | Background | Text      | Outline (badge border) |
|-----------|------------|-----------|------------------------|
| Brand     | `#0F6CBD`  | `#ffffff` | `1px solid #0F6CBD`    |
| Danger    | `#C50F1F`  | `#ffffff` | none                   |
| Warning   | `#F7630C`  | `#242424` | none  ← dark text!     |
| Success   | `#107C10`  | `#ffffff` | none                   |
| Important | `#242424`  | `#ffffff` | none                   |
| Subtle    | `#EBEBEB`  | `#616161` | none                   |
| Informative| `#EBEBEB` | `#242424` | none                   |

#### Tint (light background + colored border)
| Color     | Background | Border               | Text      |
|-----------|------------|----------------------|-----------|
| Brand     | `#EBF3FC`  | `1px solid #B4D6FA`  | `#115EA3` |
| Danger    | `#FDF3F4`  | `1px solid #EEACB2`  | `#B10E1C` |
| Warning   | `#FFF9F5`  | `1px solid #FDCFB4`  | `#8A3707` |
| Success   | `#F1FAF1`  | `1px solid #9FD89F`  | `#0E700E` |
| Important | `#616161`  | `1px solid #616161`  | `#ffffff` |
| Subtle    | `#F0F0F0`  | `1px solid #E0E0E0`  | `#616161` |
| Ghost     | `#ffffff`  | `1px solid #E0E0E0`  | `#616161` |

#### Outline (transparent background, colored border)
| Color     | Border               | Text      |
|-----------|----------------------|-----------|
| Brand     | `1px solid #0F6CBD`  | `#0F6CBD` |
| Danger    | `1px solid #C50F1F`  | `#C50F1F` |
| Warning   | `1px solid #8A3707`  | `#8A3707` |
| Success   | `1px solid #107C10`  | `#107C10` |
| Important | `1px solid #616161`  | `#616161` |
| Subtle    | `1px solid #E0E0E0`  | `#616161` |
| Ghost     | `1px solid #ffffff`  | `#ffffff` (for dark bg) |

#### Ghost (no background, no border)
| Color     | Text      |
|-----------|-----------|
| Brand     | `#0F6CBD` |
| Danger    | `#C50F1F` |
| Warning   | `#8A3707` |
| Success   | `#107C10` |
| Important | `#616161` |
| Subtle    | `#616161` |
| Ghost     | `#ffffff` (for dark bg) |

### Full inline style — Extra-Large Filled Brand badge
```js
const badgeStyle = {
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  gap: '2px',
  height: '32px',
  minWidth: '32px',
  paddingLeft: '6px',
  paddingRight: '6px',
  backgroundColor: '#0F6CBD',
  color: '#ffffff',
  borderRadius: '4px',              // ← 4px, NOT circular
  outline: '1px solid #0F6CBD',    // brand has outline matching bg
  outlineOffset: '-1px',
  overflow: 'hidden',
  fontFamily: "'Segoe UI', sans-serif",
  fontSize: '12px',
  fontWeight: 600,
  lineHeight: '16px',
}
```

---

## 4b. Presence Badge

> ⚠️ Values verified from Figma JSX export (nodes 9202-9907 and 9329-16444)

Presence badge is a **circular status icon** with a white border ring, used on avatars to show user availability.

### Sizes
| Size        | Diameter | White ring border |
|-------------|----------|-------------------|
| Tiny        | 6px      | **1px**           |
| Extra-small | 10px     | 2px               |
| Small       | 12px     | 2px               |
| Medium      | 16px     | 2px               |
| Large       | 20px     | 2px               |
| Extra-large | 28px     | 2px               |

Shape: always `borderRadius: 9999px` (circular).
White ring: CSS `border` on the outer container div (NOT `outline`).
Background of outer container also set to white — matching the avatar surface.

### In office vs Out of office
Two icon variants rendered with the same status colors:
- **In office** — filled/solid icon (e.g. solid green checkmark for Available)
- **Out of office** — outline/hollow icon (e.g. hollow green ring with checkmark for Available)

### Status Colors (same for both in/out-of-office)
| Status    | Fill color | Notes                         |
|-----------|------------|-------------------------------|
| Available | `#13A10E`  | lightGreen.primary            |
| Away      | `#EAA300`  | marigold.primary              |
| Busy      | `#C50F1F`  | cranberry.primary             |
| DND       | `#C50F1F`  | cranberry.primary             |
| Blocked   | `#C50F1F`  | cranberry.primary             |
| OOF       | `#C239B3`  | berry.primary                 |
| Offline   | `#616161`  | Neutral-Foreground-3          |
| Unknown   | `#C50F1F`  | cranberry.primary             |

### Full inline style — Medium Presence Badge (16px, Available, in-office)
```js
// Outer container: white bg + white border = the separation ring
const presenceWrapperStyle = {
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  backgroundColor: '#ffffff',   // matches surface behind avatar
  border: '2px solid #ffffff',  // white ring (1px for Tiny)
  borderRadius: '9999px',
  // width/height determined by the inner icon
}

// Inner icon: colored SVG or img tag (status-specific icon from @fluentui/react-icons)
// For inline-only use without icon library, use a colored circle:
const presenceDotStyle = {
  width: '16px',
  height: '16px',
  backgroundColor: '#13A10E',  // Available — use status color from table above
  borderRadius: '9999px',
}
```

---

## 5. Progress Bar

> ⚠️ Values verified from Figma JSX export (nodes 9121-5796, 9121-5771, 9121-5893)

### Sizes
| Size           | Height (track) |
|----------------|----------------|
| Medium (default)| **2px**       |
| Large          | **4px**        |

⚠️ Default is **2px** (Medium), NOT 4px. There is no "Thin" or 6px size.

### Structure
```
┌─────────────────────────────────────────────┐  ← Track (bg: #e6e6e6)
│████████████████████░░░░░░░░░░░░░░░░░░░░░░░░│
└─────────────────────────────────────────────┘
  ↑ Fill bar                ↑ Remaining track
```

### Colors
```
Track (background):   #e6e6e6    (Neutral-Background-6-Rest) ⚠️ NOT #e0e0e0
Brand fill:           #0f6cbd    (CompoundBrandBackground-Rest / brand80)
Success fill:         #107c10    (SuccessBackground3-Rest)
Warning fill:         #da3b01    (Status-Severe-Background-3-Rest) ⚠️ NOT #eaa300 — this is orange-red
Error fill:           #c50f1f    (DangerBackground3-Rest / cranberry.primary)
```

### Track outline (transparent — does not affect appearance)
Figma emits `outline: '1px solid rgba(255,255,255,0)'` on the track container. Omit this in production code — it renders invisible.

### Full inline style — Medium (2px) static bar
```js
// Track container
const trackStyle = {
  width: '100%',
  height: '2px',               // Medium default; use '4px' for Large
  backgroundColor: '#e6e6e6',  // Neutral-Background-6-Rest ⚠️ NOT #e0e0e0
  borderRadius: '9999px',
  overflow: 'hidden',
  position: 'relative',
  display: 'inline-flex',
  alignItems: 'flex-start',
}

// Fill bar (deterministic — value 0–100)
const fillStyle = {
  flex: '1 1 0',
  alignSelf: 'stretch',
  width: `${value}%`,          // or use flex shorthand with paddingRight trick
  backgroundColor: '#0f6cbd',  // brand — or #107c10 / #da3b01 / #c50f1f
  borderRadius: '9999px',
  transition: 'width 200ms ease',
}
```

### Indeterminate animation — Figma-verified technique
The shimmer is a **164px-wide bar** (~33% of 492px reference track) that slides from left=-100% to left=+100%. It has two layers:
1. Brand color base: `backgroundColor: '#0f6cbd'`
2. White gradient overlay on top: `linear-gradient(90deg, rgba(255,255,255,0) 0%, white 54%, rgba(255,255,255,0) 100%)`

Opacity fades in as it enters and out as it exits.

```js
// Inject keyframe once (e.g. in a <style> tag or via useEffect)
// @keyframes pb-shimmer {
//   0%   { left: -164px; opacity: 0; }
//   15%  { left:    0px; opacity: 1; }
//   70%  { left:  328px; opacity: 1; }
//   100% { left:  492px; opacity: 0; }
// }

// Track — overflow: hidden is essential
const indeterminateTrackStyle = {
  width: '100%',
  height: '2px',
  backgroundColor: '#e6e6e6',
  borderRadius: '9999px',
  overflow: 'hidden',
  position: 'relative',
}

// Shimmer container (animated — absolute position within track)
const shimmerContainerStyle = {
  width: '164px',         // ~33% of a 492px track; scale to 33% of actual track width
  height: '100%',
  position: 'absolute',
  top: 0,
  borderRadius: '9999px',
  overflow: 'hidden',
  animation: 'pb-shimmer 1.5s ease-in-out infinite',
}

// Layer 1 — brand color base (absolute, fills shimmerContainer)
const shimmerBaseStyle = {
  position: 'absolute',
  inset: 0,
  backgroundColor: '#0f6cbd',
}

// Layer 2 — white gradient overlay on top (absolute, same size)
const shimmerGlowStyle = {
  position: 'absolute',
  inset: 0,
  background: 'linear-gradient(90deg, rgba(255,255,255,0) 0%, #ffffff 54%, rgba(255,255,255,0) 100%)',
}
```

Responsive shimmer width: set `shimmerContainerStyle.width` to `'33%'` of the track's actual pixel width. For a track you control, calculate: `trackWidthPx * 0.333` and set as a fixed pixel value. Do NOT use `33%` as a CSS percentage inside an `overflow: hidden` track — it won't animate correctly.

---

## 6. SearchBox

> ⚠️ Values verified from Figma JSX export (node 9315-3026)

SearchBox is a specialized input with a **search icon always present on the left**. It shares the same 4 appearances as TextField but adds a visible **bottom accent line** in Outline and Underline appearances at rest.

### Sizes
| Size   | Height | H-padding (outer) | Icon  | Font  | Line height | Inner V-padding |
|--------|--------|-------------------|-------|-------|-------------|-----------------|
| Small  | 24px   | 6px               | 16px  | 12px  | 16px        | 4px each side   |
| Medium | 32px   | 8px               | 20px  | 14px  | 20px        | 6px each side   |
| Large  | 40px   | 10px              | 24px  | 16px  | 22px        | 6px each side   |

Icon color: `#616161` (NeutralForeground3) — same color as placeholder text icon
Icon-to-input gap: `4px`
Placeholder text: `#707070` (NeutralForeground4)

### Bottom accent line — Figma-confirmed behavior
The bottom line (1px dark underline) is **NOT present on FilledDarker/FilledLighter** at rest.
It IS present on **Outline** and **Underline** appearances:

| State   | Line height | Color       | Token                        |
|---------|-------------|-------------|------------------------------|
| Rest    | 1px         | `#616161`   | colorNeutralStrokeAccessible |
| Hover   | 1px         | `#575757`   | colorNeutralStrokeAccessibleHover |
| Focus   | 2px         | `#0f6cbd`   | colorBrandStrokeCompound     |

Focus bar also has: `borderBottomRightRadius: 4, borderBottomLeftRadius: 4`
Position: `left: 0, top: (height - 2)px` for the 2px focus bar; `top: (height - 1)px` for the 1px rest/hover line.

### 4 Appearances × 3 States

#### Outline (default)
| State  | Background | Box outline          | Bottom line          |
|--------|------------|----------------------|----------------------|
| Rest   | `#ffffff`  | `1px #d1d1d1` (inset)| `1px #616161` (abs)  |
| Hover  | `#ffffff`  | `1px #c7c7c7` (inset)| `1px #575757` (abs)  |
| Focus  | `#ffffff`  | `1px #d1d1d1` (inset)| `2px #0f6cbd` (abs)  |

Note: Outline focus keeps the box border at `#d1d1d1` — it does NOT turn brand. Only the bottom bar changes.

#### FilledDarker
| State  | Background | Box outline | Bottom line  |
|--------|------------|-------------|--------------|
| Rest   | `#f5f5f5`  | none        | none         |
| Hover  | `#f5f5f5`  | none        | none         |
| Focus  | `#f5f5f5`  | none        | `2px #0f6cbd`|

#### FilledLighter
| State  | Background | Box outline | Bottom line  |
|--------|------------|-------------|--------------|
| Rest   | `#ffffff`  | none        | none         |
| Hover  | `#ffffff`  | none        | none         |
| Focus  | `#ffffff`  | none        | `2px #0f6cbd`|

#### Underline
| State  | Background  | Box outline | Bottom line          |
|--------|-------------|-------------|----------------------|
| Rest   | transparent | none        | `1px #616161` (abs)  |
| Hover  | transparent | none        | `1px #575757` (abs)  |
| Focus  | transparent | none        | `2px #0f6cbd` (abs)  |

### Full inline style — Medium Outline SearchBox
```js
// Outer wrapper — position:relative so accent line can be absolute
const searchBoxWrapperStyle = {
  position: 'relative',
  overflow: 'hidden',       // required: clips accent line to border-radius
  borderRadius: '4px',
  display: 'inline-flex',
  flexDirection: 'column',
}

// Inner container
const searchBoxInnerStyle = {
  alignSelf: 'stretch',
  paddingLeft: '8px',
  paddingRight: '8px',
  backgroundColor: '#ffffff',
  overflow: 'hidden',
  borderRadius: '4px',
  outline: '1px solid #d1d1d1',  // Outline appearance — omit for Filled/Underline
  outlineOffset: '-1px',
  display: 'inline-flex',
  alignItems: 'center',
  gap: '10px',
}

// Icon + input row
const innerRowStyle = {
  flex: '1 1 0',
  display: 'flex',
  alignItems: 'center',
  gap: '4px',                // gap between icon and text
}

// Search icon (20×20 for Medium)
const iconStyle = {
  width: '20px',
  height: '20px',
  color: '#616161',          // NeutralForeground3
  flexShrink: 0,
}

// Input field
const inputStyle = {
  flex: '1 1 0',
  height: '32px',
  paddingLeft: '2px',
  paddingRight: '2px',
  paddingTop: '6px',
  paddingBottom: '6px',
  border: 'none',
  outline: 'none',
  backgroundColor: 'transparent',
  fontSize: '14px',
  fontWeight: 400,
  lineHeight: '20px',
  fontFamily: "'Segoe UI', sans-serif",
  color: '#242424',          // typed text color (NeutralForeground1)
}
// Placeholder text color: #707070 (NeutralForeground4) — via CSS ::placeholder or a fake div

// Bottom accent line (absolute, Outline + Underline appearances only)
const accentLineStyle = {
  position: 'absolute',
  left: 0,
  top: '31px',               // height - 1  (for Medium 32px)
  width: '100%',
  height: '1px',
  backgroundColor: '#616161', // rest: #616161 | hover: #575757 | focus: N/A
}

// Focus bar (replaces accent line on focus — 2px)
const focusBarStyle = {
  position: 'absolute',
  left: 0,
  top: '30px',               // height - 2  (for Medium 32px)
  width: '100%',
  height: '2px',
  backgroundColor: '#0f6cbd',
  borderBottomRightRadius: '4px',
  borderBottomLeftRadius: '4px',
}
```

### SearchBox vs TextField — key differences
| Property | TextField | SearchBox |
|---|---|---|
| Icon | Optional (contentBefore) | Always present (search icon) |
| H-padding (Medium) | 10px | **8px** |
| Bottom accent line | Underline appearance only | Outline + Underline appearances |
| Accent at rest | N/A (Outline has full box) | 1px `#616161` dark line |

---

## Common Component Patterns

### Focus ring (keyboard navigation)
```js
// Applied on :focus-visible
{
  outline: '2px solid #0f6cbd',   // brand80 — Fluent 2 Web
  outlineOffset: '2px',
}
```

### Disabled state (universal)
```js
{
  opacity: 1,                   // Fluent doesn't use opacity for disabled
  color: '#bdbdbd',             // NeutralForegroundDisabled (grey74) ⚠️ NOT #a8a8a8
  backgroundColor: '#f0f0f0',  // NeutralBackgroundDisabled (grey94)
  border: '1px solid #f0f0f0', // or transparent
  cursor: 'not-allowed',
  pointerEvents: 'none',
}
```

### Selected / Active state chip
```js
{
  backgroundColor: '#ebf3fc',     // brand160
  border: '1px solid #0f6cbd',   // brand80
  color: '#0f6cbd',
}
```

### Tooltip
```js
{
  backgroundColor: '#242424',     // grey14
  color: '#ffffff',
  borderRadius: '4px',
  padding: '4px 8px',
  fontSize: '12px',
  fontWeight: 400,
  maxWidth: '240px',
  boxShadow: '0 4px 8px rgba(0,0,0,.14), 0 0 2px rgba(0,0,0,.12)',  // shadow8
}
```

### Divider
```js
{
  height: '1px',
  backgroundColor: '#ebebeb',   // grey92 / colorNeutralStroke2 (subtle divider)
  border: 'none',
  margin: '0',
}
```

---

## Semantic Color Aliases (light mode)

| Semantic name                  | Hardcoded value | Usage                                      |
|--------------------------------|-----------------|---------------------------------------------|
| colorNeutralForeground1        | `#242424`       | Primary text, card titles, headings ⚠️ (NOT #141414 — Figma confirmed) |
| colorNeutralForeground2        | `#424242`       | Body text, secondary text                  |
| colorNeutralForeground3        | `#616161`       | Metadata / subtext in card headers ⚠️ (NOT #a8a8a8) |
| colorNeutralForeground4        | `#707070`       | Tertiary / placeholder text                |
| colorNeutralForegroundDisabled | `#bdbdbd`       | Disabled text and icons                    |
| colorNeutralBackground1        | `#ffffff`       | Primary bg (canvas, card Filled)           |
| colorNeutralBackground2        | `#fafafa`       | Secondary bg (card Filled-Alt)             |
| colorNeutralBackground3        | `#f5f5f5`       | Tertiary bg (hover on bg1, Input FilledDarker) |
| colorNeutralBackground4        | `#f0f0f0`       | Disabled bg                                |
| colorNeutralBackgroundDisabled | `#f0f0f0`       | Disabled card/button background            |
| colorNeutralStroke1            | `#d1d1d1`       | Default outline border (Input, Card Outline) ⚠️ (NOT #e0e0e0) |
| colorNeutralStroke1Hover       | `#c7c7c7`       | Hovered border                             |
| colorNeutralStroke1Pressed     | `#b3b3b3`       | Pressed border                             |
| colorNeutralStroke1Selected    | `#bdbdbd`       | Selected/checked border                    |
| colorNeutralStrokeDisabled     | `#e0e0e0`       | Disabled border                            |
| colorNeutralStroke2            | `#ebebeb`       | Subtle border                              |
| colorNeutralStrokeAccessible   | `#616161`       | Underline/accent line at rest (SearchBox, Underline input) |
| colorNeutralStrokeAccessibleHover | `#575757`    | Underline/accent line on hover             |
| colorBrandStrokeCompound       | `#0f6cbd`       | Focus bottom bar (input, search box)       |
| colorBrandForeground1          | `#0f6cbd`       | Links, primary action text (brand80)       |
| colorBrandForeground2          | `#115ea3`       | Brand secondary text (brand70)             |
| colorBrandBackground1          | `#0f6cbd`       | Primary button bg                          |
| colorBrandBackground2          | `#ebf3fc`       | Brand tinted bg (brand160)                 |
| colorBrandBackgroundHover      | `#115ea3`       | Primary button hover bg (brand70)          |
| colorBrandBackgroundPressed    | `#0c3b5e`       | Primary button pressed bg (brand40)        |
| colorPaletteRedForeground1     | `#c50f1f`       | Error text (cranberry.primary)             |
| colorPaletteRedBackground1     | `#fdf3f4`       | Error surface (light)                      |
| colorPaletteGreenForeground1   | `#107c10`       | Success text                               |
| colorPaletteGreenBackground1   | `#f1faf1`       | Success surface (light)                    |
| colorPaletteYellowForeground1  | `#835b00`       | Warning text                               |
| colorPaletteYellowBackground1  | `#fefbf4`       | Warning surface (light)                    |

---

## 7. Toast

> Fluent 2 `<Toast>` — temporary surface for non-critical status messages. Always appears bottom-right or top-right of the viewport, stacks vertically with gap.

### Container

```
background:    #ffffff          (NeutralBackground1.Rest)
boxShadow:     '0 8px 16px rgba(0,0,0,.14), 0 0 2px rgba(0,0,0,.12)'   (Shadow16)
borderRadius:  4px              (corner-radius/modal/medium)
padding:       12px             (spacingHorizontalM = spacingVerticalM)
minWidth:      292px
width:         292px            (fixed in Figma; can flex wider)
display:       flex
flexDirection: column
alignItems:    flex-start
```

### Toast Header (always rendered)

Row layout: status icon + title text (flex-1) + end content.

| Slot          | Size    | Alignment   | Details                              |
|---------------|---------|-------------|--------------------------------------|
| Status icon   | 20×20px | center      | Overflow:hidden; icon is 16×16px inside |
| Title text    | flex-1  | flex-start  | 14px / 600 / 20px lh / `#242424`    |
| End container | shrink-0| center (h=20px) | Dismiss, Timestamp, or Action link |

```js
const toastHeaderStyle = {
  display: 'flex',
  flexDirection: 'row',
  alignItems: 'flex-start',
  gap: '12px',           // spacingHorizontalM
  width: '100%',
}

const statusContentStyle = {
  flex: '1 1 0',
  display: 'flex',
  flexDirection: 'row',
  alignItems: 'flex-start',
  gap: '8px',            // spacingHorizontalS
  minWidth: '1px',
}

const titleStyle = {
  flex: '1 1 0',
  fontSize: '14px',
  fontWeight: 600,
  lineHeight: '20px',
  color: '#242424',      // NeutralForeground1.Rest
  wordBreak: 'break-word',
}
```

### Status Icon Colors (16×16 icon inside 20×20 container)

| Intent        | Icon name        | Icon color  | Token                              |
|---------------|------------------|-------------|-------------------------------------|
| Informational | InfoFilled       | `#616161`   | colorNeutralForeground3             |
| Success       | CheckmarkCircle  | `#107c10`   | colorPaletteGreenForeground1        |
| Warning       | Warning          | `#bc4b09`   | colorStatusWarningForeground1       |
| Error         | DiamondDismiss   | `#c50f1f`   | colorPaletteRedForeground1          |
| Spinner       | `<Spinner>`      | `#b4d6fa` / `#0f6cbd` | 16px brand spinner     |
| Avatar        | `<Avatar>`       | —           | 16px avatar (circular)              |
| Custom icon   | Any              | —           | 14–16px icon within 20px container  |

### End Content Types

**Dismiss button** (default):
```js
const dismissContainerStyle = {
  display: 'flex',
  alignItems: 'center',
  height: '20px',
  flexShrink: 0,
  cursor: 'pointer',
}
// 20×20 dismiss icon; color: #242424 (DismissRegular icon, 12px)
```

**Timestamp** (alternative to dismiss):
```js
const timestampStyle = {
  fontSize: '12px',
  fontWeight: 400,
  lineHeight: '16px',
  color: '#242424',
  whiteSpace: 'nowrap',
}
```

**Action link in header** (alternative to dismiss):
```js
const headerActionStyle = {
  fontSize: '14px',
  fontWeight: 400,
  lineHeight: '20px',
  color: '#115ea3',      // BrandForegroundLink.Rest
  whiteSpace: 'nowrap',
  cursor: 'pointer',
}
```

### Toast Body (optional)

Body is indented to align with title text (icon width + gap = `paddingLeft: '28px'`).

```js
const toastBodyStyle = {
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'flex-start',
  paddingLeft: '28px',   // 20px icon + 8px gap
  width: '100%',
}
```

**Secondary text** (first body line):
```js
{ fontSize: '14px', fontWeight: 400, lineHeight: '20px', color: '#242424' }
```

**Tertiary text** (optional, second body line):
```js
{ fontSize: '12px', fontWeight: 400, lineHeight: '16px', color: '#424242' }  // NeutralForeground2
```

**Progress bar in body** (optional):
```js
const progressContainerStyle = {
  display: 'flex',
  flexDirection: 'column',
  gap: '8px',
  paddingTop: '8px',
  paddingBottom: '8px',
  width: '100%',
}

const progressTrackStyle = {
  height: '2px',
  width: '100%',
  backgroundColor: '#e6e6e6',
  borderRadius: '9999px',
  overflow: 'hidden',
}

const progressFillStyle = {
  height: '100%',
  backgroundColor: '#0f6cbd',
  borderRadius: '9999px',
  // width: `${percent}%`
}

const progressTextStyle = {
  fontSize: '12px',
  fontWeight: 400,
  lineHeight: '16px',
  color: '#242424',
}
```

**Quick actions** (optional link buttons, bottom of body):
```js
const quickActionsStyle = {
  display: 'flex',
  flexDirection: 'row',
  gap: '16px',           // spacingHorizontalL
  paddingTop: '7px',
  width: '100%',
}

const quickActionLinkStyle = {
  fontSize: '14px',
  fontWeight: 400,
  lineHeight: '20px',
  color: '#115ea3',      // BrandForegroundLink.Rest
  whiteSpace: 'nowrap',
  cursor: 'pointer',
}
```

### Full Inline Style — Informational Toast with Body + Dismiss

```js
// Wrapper (position:fixed in real usage, e.g. bottom-right)
const toastStyle = {
  backgroundColor: '#ffffff',
  boxShadow: '0 8px 16px rgba(0,0,0,.14), 0 0 2px rgba(0,0,0,.12)',
  borderRadius: '4px',
  padding: '12px',
  minWidth: '292px',
  width: '292px',
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'flex-start',
}

// Header row
<div style={{ display:'flex', flexDirection:'row', alignItems:'flex-start', gap:'12px', width:'100%' }}>
  {/* Status content */}
  <div style={{ flex:'1 1 0', display:'flex', flexDirection:'row', alignItems:'flex-start', gap:'8px', minWidth:'1px' }}>
    {/* Icon slot: 20×20, overflow:hidden, icon is 16×16 centered inside */}
    <div style={{ width:'20px', height:'20px', flexShrink:0, overflow:'hidden', position:'relative', display:'flex', alignItems:'center' }}>
      {/* <InfoFilled style={{ width:16, height:16, color:'#616161' }} /> */}
    </div>
    <p style={{ flex:'1 1 0', fontSize:'14px', fontWeight:600, lineHeight:'20px', color:'#242424', wordBreak:'break-word' }}>
      Primary information
    </p>
  </div>
  {/* Dismiss */}
  <div style={{ display:'flex', alignItems:'center', height:'20px', flexShrink:0, cursor:'pointer' }}>
    {/* <DismissRegular style={{ width:20, height:20, color:'#242424' }} /> */}
  </div>
</div>

{/* Body (optional) */}
<div style={{ display:'flex', flexDirection:'column', alignItems:'flex-start', paddingLeft:'28px', width:'100%' }}>
  <p style={{ fontSize:'14px', fontWeight:400, lineHeight:'20px', color:'#242424', width:'100%', wordBreak:'break-word' }}>
    Secondary information
  </p>
  {/* Quick actions (optional) */}
  <div style={{ display:'flex', flexDirection:'row', gap:'16px', paddingTop:'7px', width:'100%' }}>
    <span style={{ fontSize:'14px', fontWeight:400, lineHeight:'20px', color:'#115ea3', whiteSpace:'nowrap', cursor:'pointer' }}>
      Action
    </span>
  </div>
</div>
```

### Stacking / Positioning

Toasts stack from the bottom-right corner (or top-right). Container is `position: fixed`. Gap between stacked toasts: `8px`.

---

## 11. Dropdown / Combobox

> Fluent 2 `<Dropdown>` / `<Combobox>` — trigger field + listbox popup. Trigger appearance matches TextField exactly (same sizes, same 4 appearances, same bottom accent line). Listbox opens directly below the trigger.

### Trigger Field — Sizes

| Size    | Total height | H-padding | Chevron size | Font | Line height | Bottom line top (rest) |
|---------|-------------|-----------|--------------|------|-------------|------------------------|
| Small   | 24px        | 6px       | 16px         | 12px | 16px        | 23px                   |
| Medium  | 32px (default)| 10px   | 20px         | 14px | 20px        | 31px                   |
| Large   | 40px        | 12px      | 24px         | 16px | 22px        | 39px                   |

Inner text slot has additional `paddingLeft: 2, paddingRight: 2` plus vertical padding (Small: 4px, Medium/Large: 6px).

**Placeholder color:** `#707070` (colorNeutralForeground4) — new token, applies to Dropdown, TextField, SearchBox.

### Trigger Field — 4 Appearances

Same as TextField (Section 3) — see that section for full state table. Key differences from TextField:
- Right side content: `ChevronDown` icon (NOT a freeform text cursor)
- Chevron icon color: `#616161` (NeutralForeground3) — always, regardless of state

**Chevron icon padding (right side):**
| Size   | paddingTop | paddingBottom | paddingLeft | paddingRight |
|--------|-----------|---------------|-------------|--------------|
| Small  | 4px       | 4px           | 2px         | 6px          |
| Medium | 6px       | 6px           | 2px         | 10px         |
| Large  | 8px       | 8px           | 2px         | 12px         |

#### Appearance summary (trigger at rest)

| Appearance    | Background  | Box outline (inset)             | Bottom accent line (rest) |
|---------------|-------------|----------------------------------|---------------------------|
| Outline       | `#ffffff`   | `1px solid #d1d1d1`              | `1px solid #616161`       |
| Underline     | transparent | none                             | `1px solid #616161`       |
| FilledLighter | `#ffffff`   | `1px solid transparent` (hidden) | none                      |
| FilledDarker  | `#f5f5f5`   | `1px solid transparent` (hidden) | none                      |

#### Focus state (all appearances — trigger open)

```
height: 2px
background: #0f6cbd          (colorBrandStrokeCompound)
position: absolute, left: 0
top: [triggerHeight - 2]px   (22 / 30 / 38 for S/M/L)

// Outline / Filled appearances:
borderBottomRightRadius: 4px, borderBottomLeftRadius: 4px

// Underline appearance:
borderRadius: 1px            (uniform — slightly different from Outline)
```

### Listbox (open state)

```js
const listboxStyle = {
  backgroundColor: '#ffffff',
  boxShadow: '0 8px 16px rgba(0,0,0,.14), 0 0 2px rgba(0,0,0,.12)',  // Shadow16
  borderRadius: '4px',
  overflow: 'hidden',
  // Inner scroll container:
  padding: '4px',
  display: 'flex',
  flexDirection: 'column',
  gap: '2px',
}
```

### List Item Types

#### Group Header
```js
const headerItemStyle = {
  height: '32px',
  paddingTop: '8px',
  paddingBottom: '8px',
  paddingLeft: '6px',
  paddingRight: '6px',
  borderRadius: '4px',
  display: 'flex',
  alignItems: 'center',
}
const headerTextStyle = {
  fontSize: '12px',
  fontWeight: 600,
  lineHeight: '16px',
  color: '#616161',          // NeutralForeground3
}
```

#### Option Item (single-select, with optional icon)

```js
const optionItemStyle = (state) => ({
  height: '32px',
  paddingTop: '6px',
  paddingBottom: '6px',
  paddingLeft: '6px',
  borderRadius: '4px',
  display: 'flex',
  alignItems: 'center',
  gap: '4px',
  cursor: 'default',
  backgroundColor:
    state === 'hover'   ? '#f5f5f5'   // NeutralBackground3Hover
    : state === 'pressed' ? '#e0e0e0' // NeutralBackground3Pressed
    : 'transparent',
})

// Checkmark slot (20px wide, empty when not selected — reserves space for alignment)
const checkmarkSlotStyle = {
  width: '20px',
  height: '20px',
  flexShrink: 0,
  // When selected: render CheckmarkRegular icon, color #0f6cbd (BrandForeground1)
}

// Icon slot (optional)
const iconSlotStyle = {
  width: '20px',
  height: '20px',
  overflow: 'hidden',
  position: 'relative',
  flexShrink: 0,
  // Icon shape: 14×14px at left:3, top:3, color: #424242 (NeutralForeground2)
}

// Option text wrapper
const optionTextStyle = {
  paddingBottom: '2px',
  paddingLeft: '2px',
  paddingRight: '2px',
  fontSize: '14px',
  fontWeight: 400,
  lineHeight: '20px',
  color: '#424242',          // NeutralForeground2
}
```

#### Selected option (checkmark visible)
- Checkmark slot: renders `CheckmarkRegular` icon, `color: '#0f6cbd'` (BrandForeground1)
- Text color: `#242424` (NeutralForeground1) — slightly darker than unselected

### Full Inline Style — Medium Outline Trigger at Rest

```js
// Outer wrapper (position:relative for the accent line)
const dropdownTriggerStyle = {
  position: 'relative',
  display: 'flex',
  flexDirection: 'column',
  alignSelf: 'stretch',
  overflow: 'hidden',
  borderRadius: '4px',
}

// Inner row
const triggerRowStyle = {
  display: 'flex',
  flexDirection: 'row',
  alignItems: 'center',
  gap: '10px',
  backgroundColor: '#ffffff',    // Outline bg
  outline: '1px solid #d1d1d1',  // Outline border (inset)
  outlineOffset: '-1px',
  borderRadius: '4px',
  overflow: 'hidden',
}

// Left content (text)
const triggerContentStyle = {
  flex: '1 1 0',
  paddingLeft: '10px',           // Medium H-padding
  paddingRight: '10px',
  display: 'flex',
  alignItems: 'center',
}

const triggerTextStyle = {
  flex: '1 1 0',
  height: '32px',                // Medium text slot height
  paddingLeft: '2px',
  paddingRight: '2px',
  paddingTop: '6px',
  paddingBottom: '6px',
  overflow: 'hidden',
  fontSize: '14px',
  fontWeight: 400,
  lineHeight: '20px',
  color: '#707070',              // Placeholder (NeutralForeground4)
  // Selected value: color: '#242424'
}

// Right side (chevron)
const chevronSlotStyle = {
  paddingTop: '6px',
  paddingBottom: '6px',
  paddingLeft: '2px',
  paddingRight: '10px',          // Medium R-padding
  display: 'flex',
  alignItems: 'center',
  gap: '4px',
}
// ChevronDown icon: 20×20px, color: '#616161'

// Bottom accent line (rest — Outline/Underline only)
const restAccentLineStyle = {
  position: 'absolute',
  left: '0',
  width: '100%',
  top: '31px',                   // Medium: height(32) - 1
  height: '1px',
  backgroundColor: '#616161',   // NeutralStrokeAccessible
}

// Bottom accent line (focus — all appearances)
const focusAccentLineStyle = {
  position: 'absolute',
  left: '0',
  width: '100%',
  top: '30px',                   // Medium: height(32) - 2
  height: '2px',
  backgroundColor: '#0f6cbd',   // BrandStrokeCompound
  borderBottomRightRadius: '4px',
  borderBottomLeftRadius: '4px',
}
```

New token: `colorNeutralForeground4` = `#707070` (placeholder text — Dropdown, TextField, SearchBox)

---

## 10. Checkbox

> Fluent 2 `<Checkbox>` — three states (unchecked, checked, indeterminate) × two shapes (square / circular). Medium size only documented here.

### Anatomy

```
[gap: 4px]
┌───────────────────────────────┐
│ padding:8  ┌─────────┐  label │  paddingTop: 6
│            │ 16×16px │        │  paddingBottom: 6
│            └─────────┘        │  paddingRight: 8
└───────────────────────────────┘
```

- Box: `16×16px`, `position: relative`
- Click-target: `padding: 8px` surrounding the box
- Gap between box and label: `4px` (flex row on the outer wrapper)
- Label: `fontSize: 14px, fontWeight: 400, lineHeight: 20px`

### Shape Variants

| Shape    | borderRadius | Notes                                               |
|----------|-------------|-----------------------------------------------------|
| Square   | `2px`       | Default Checkbox                                    |
| Circular | `9999px`    | Unchecked + Checked. Indeterminate uses `8px` instead |

### State Color Tables

**Critical UX detail:** The unchecked label color *changes with interaction state* — subdued at rest, progressively darker. Checked/Indeterminate labels stay at #242424 (enabled).

#### Unchecked (box: border only, no fill)

| State    | Border color  | Label color | Token                    |
|----------|---------------|-------------|--------------------------|
| Rest     | `#616161`     | `#616161`   | NeutralStrokeAccessible / NeutralForeground3 |
| Hover    | `#575757`     | `#424242`   | NeutralStrokeAccessibleHover / NeutralForeground2 |
| Pressed  | `#4d4d4d`     | `#242424`   | NeutralStrokeAccessiblePressed / NeutralForeground1 |
| Focus    | `#616161`     | `#616161`   | Same as rest + double outline ring |
| Disabled | `#e0e0e0`     | `#bdbdbd`   | NeutralStrokeDisabled / NeutralForegroundDisabled |

#### Checked (box: solid fill + checkmark)

| State    | Box fill   | Checkmark  | Label color |
|----------|------------|------------|-------------|
| Rest     | `#0f6cbd`  | `#ffffff`  | `#242424`   |
| Hover    | `#115ea3`  | `#ffffff`  | `#242424`   |
| Pressed  | `#0f548c`  | `#ffffff`  | `#242424`   |
| Focus    | `#0f6cbd`  | `#ffffff`  | `#616161`   |
| Disabled | outline `#e0e0e0` (inset) | `#bdbdbd` | `#bdbdbd` |

> Disabled checked uses `outline: '1px solid #e0e0e0', outlineOffset: '-1px'` — NOT `border` — same inset technique as Badge.

#### Indeterminate (box: outlined + centered dot)

| State    | Outline/border | Dot fill   | Label color |
|----------|----------------|------------|-------------|
| Rest     | `#0f6cbd`      | `#0f6cbd`  | `#242424`   |
| Hover    | `#115ea3`      | `#115ea3`  | `#242424`   |
| Pressed  | `#0f548c`      | `#0f548c`  | `#242424`   |
| Focus    | `#0f6cbd`      | `#0f6cbd`  | `#616161`   |
| Disabled | `#e0e0e0`      | `#bdbdbd`  | `#bdbdbd`   |

Square indeterminate uses `outline` (inset): `outline: '1px solid {color}', outlineOffset: '-1px'`
Circular indeterminate uses `border`: `border: '1px solid {color}'`

### Checkmark Dimensions

```
Box: 16×16px
  Checkmark shape: 8×6px, left: 4px, top: 5px
  Indeterminate dot: 8×8px, left: 4px, top: 4px, borderRadius: 9999px
```

The checkmark and indeterminate dot are both `position: absolute` inside the `position: relative` 16×16 box.

### Focus Ring

Same double-ring pattern as Switch — applied to the **outer flex wrapper** (not the box):
```js
// Outer wrapper
{ borderRadius: '4px', outline: '3px solid #ffffff', outlineOffset: '-3px' }
// Inner wrapper (same element, or nested)
{ borderRadius: '4px', outline: '2px solid #000000', outlineOffset: '-2px' }
```

### Full Inline Style Example

```js
// Outer row (box + label)
const checkboxRowStyle = {
  display: 'inline-flex',
  flexDirection: 'row',
  alignItems: 'flex-start',
  gap: '4px',
  cursor: disabled ? 'not-allowed' : 'pointer',
}

// Click-target wrapper
const checkboxHitAreaStyle = {
  padding: '8px',
  display: 'flex',
  alignItems: 'flex-start',
  flexShrink: 0,
}

// The 16×16 box — unchecked square rest
const checkboxBoxStyle = {
  width: '16px',
  height: '16px',
  borderRadius: '2px',          // '9999px' for circular
  position: 'relative',
  boxSizing: 'border-box',
  // Unchecked: border only
  border: '1px solid #616161',
  // Checked: no border, fill
  // backgroundColor: '#0f6cbd',
  // border: 'none',
  // Indeterminate square: outline inset
  // outline: '1px solid #0f6cbd', outlineOffset: '-1px', border: 'none',
}

// Checkmark (checked state only)
const checkmarkStyle = {
  position: 'absolute',
  width: '8px',
  height: '6px',
  left: '4px',
  top: '5px',
  backgroundColor: '#ffffff',   // '#bdbdbd' when disabled
  // In practice: use a CheckmarkFilled SVG icon sized 12px or render as background
}

// Indeterminate dot (indeterminate state only)
const indeterminateDotStyle = {
  position: 'absolute',
  width: '8px',
  height: '8px',
  left: '4px',
  top: '4px',
  borderRadius: '9999px',
  backgroundColor: '#0f6cbd',   // matches outline color; '#bdbdbd' when disabled
}

// Label
const checkboxLabelStyle = (state, checked) => ({
  paddingTop: '6px',
  paddingBottom: '6px',
  paddingRight: '8px',
  fontSize: '14px',
  fontWeight: 400,
  lineHeight: '20px',
  color:
    state === 'disabled' ? '#bdbdbd'
    : !checked && state === 'rest' ? '#616161'
    : !checked && state === 'hover' ? '#424242'
    : '#242424',
})
```

---

## 9. Switch

> Fluent 2 `<Switch>` — binary toggle. Track is 40×20px pill; thumb is 14×14px circle that slides inside it.

### Anatomy

```
[  click target padding: 8px all sides  ]
┌──────────────────────────────────────┐
│  Track: 40×20px, borderRadius: 10px  │
│    Thumb: 14×14px, borderRadius: 50% │
│      Unchecked: thumb left  (~3px)   │
│      Checked:   thumb right (~23px)  │
└──────────────────────────────────────┘
```

- Track `borderRadius: '10px'` (half of height — always a full pill)
- Thumb offset from edge: `(20 - 14) / 2 = 3px` (top and start/end)
- Unchecked thumb `left: 3px`; Checked thumb `left: 23px` (= 40 − 14 − 3)
- Transition: `transition: 'left 150ms ease'` (durationFast)

### Unchecked States

Track has transparent background + border. Thumb fills with same color as border.

| State    | Track border          | Thumb fill  | Token                              |
|----------|-----------------------|-------------|-------------------------------------|
| Rest     | `1px solid #616161`   | `#616161`   | colorNeutralStrokeAccessible        |
| Hover    | `1px solid #575757`   | `#575757`   | colorNeutralStrokeAccessibleHover   |
| Pressed  | `1px solid #4d4d4d`   | `#4d4d4d`   | colorNeutralStrokeAccessiblePressed |
| Focus    | `1px solid #616161`   | `#616161`   | + double focus ring (see below)     |
| Disabled | `1px solid #e0e0e0`   | `#bdbdbd`   | NeutralStrokeDisabled / FgDisabled  |

### Checked States

Track has solid brand fill. Thumb is always white.

| State    | Track background | Thumb fill  | Token                              |
|----------|------------------|-------------|-------------------------------------|
| Rest     | `#0f6cbd`        | `#ffffff`   | colorBrandBackgroundCompound        |
| Hover    | `#115ea3`        | `#ffffff`   | colorBrandBackgroundCompoundHover   |
| Pressed  | `#0f548c`        | `#ffffff`   | colorBrandBackgroundCompoundPressed |
| Focus    | `#0f6cbd`        | `#ffffff`   | + double focus ring (see below)     |
| Disabled | `#f0f0f0`        | `#bdbdbd`   | NeutralBackgroundDisabled           |

New token: `colorNeutralStrokeAccessiblePressed` = `#4d4d4d`
New token: `colorBrandBackgroundCompoundPressed` = `#0f548c` (brand60)

### Focus Ring (double outline)

Fluent uses two concentric outlines for keyboard focus on Switch (same pattern as other controls):

```js
// Applied to the outermost wrapper element
const focusOuterStyle = {
  borderRadius: '4px',
  outline: '3px solid #ffffff',   // NeutralStrokeFocus1 — white halo
  outlineOffset: '-3px',          // inset
}

// Applied to the inner switch container
const focusInnerStyle = {
  borderRadius: '4px',
  outline: '2px solid #000000',   // NeutralStrokeFocus2 — black ring
  outlineOffset: '-2px',          // inset
}
```

### Label Positions & Spacing

Label uses: `{ fontSize: '14px', fontWeight: 400, lineHeight: '20px' }`
- Enabled: `color: '#242424'`
- Disabled: `color: '#bdbdbd'`

#### Switch + Label (inline — label after switch, default)
```
[ switch ] [ label ]
paddingLeft: 4, paddingRight: 8  ← on the label wrapper
```

#### Switch + Label (inline — label before switch)
```
[ label ] [ switch ]
paddingLeft: 8, paddingRight: 4  ← on the label wrapper
```

#### Switch + Label (stacked — label above switch)
```
[ label ]     paddingLeft: 8, paddingRight: 8 on label wrapper
[ switch ]    paddingTop: 4 on the outer column wrapper
```

### Full Inline Style Example

```js
// Track container (position:relative so thumb can be absolute)
const trackStyle = (checked, disabled, state) => ({
  position: 'relative',
  width: '40px',
  height: '20px',
  borderRadius: '10px',
  flexShrink: 0,
  cursor: disabled ? 'not-allowed' : 'pointer',
  boxSizing: 'border-box',
  transition: 'background-color 150ms ease, border-color 150ms ease',
  // Unchecked
  ...(!checked && !disabled && state === 'rest'    && { border: '1px solid #616161', backgroundColor: 'transparent' }),
  ...(!checked && !disabled && state === 'hover'   && { border: '1px solid #575757', backgroundColor: 'transparent' }),
  ...(!checked && !disabled && state === 'pressed' && { border: '1px solid #4d4d4d', backgroundColor: 'transparent' }),
  ...(!checked && disabled                         && { border: '1px solid #e0e0e0', backgroundColor: 'transparent' }),
  // Checked
  ...(checked  && !disabled && state === 'rest'    && { border: 'none', backgroundColor: '#0f6cbd' }),
  ...(checked  && !disabled && state === 'hover'   && { border: 'none', backgroundColor: '#115ea3' }),
  ...(checked  && !disabled && state === 'pressed' && { border: 'none', backgroundColor: '#0f548c' }),
  ...(checked  && disabled                         && { border: 'none', backgroundColor: '#f0f0f0' }),
})

// Thumb (absolute inside track)
const thumbStyle = (checked, disabled, uncheckedColor) => ({
  position: 'absolute',
  width: '14px',
  height: '14px',
  borderRadius: '9999px',
  top: '3px',
  left: checked ? '23px' : '3px',
  transition: 'left 150ms ease',
  backgroundColor:
    disabled           ? '#bdbdbd'
    : checked          ? '#ffffff'
    : uncheckedColor,   // '#616161' at rest
})

// Label
const switchLabelStyle = (disabled) => ({
  fontSize: '14px',
  fontWeight: 400,
  lineHeight: '20px',
  color: disabled ? '#bdbdbd' : '#242424',
  userSelect: 'none',
  cursor: disabled ? 'not-allowed' : 'pointer',
})
```

### Wrapper for Label-After (most common layout)

```js
// Outer clickable row
const switchRowStyle = {
  display: 'inline-flex',
  flexDirection: 'row',
  alignItems: 'center',
  padding: '0',          // click target padding is 8px on the track wrapper below
}

// Track click-target wrapper (adds the 8px padding that forms the hit area)
const switchHitAreaStyle = {
  padding: '8px',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
}

// Label wrapper (label after switch)
const labelWrapperStyle = {
  paddingLeft: '4px',
  paddingRight: '8px',
}
```

---

## 8. Spinner

> Fluent 2 `<Spinner>` — circular indeterminate loading indicator. No determinate variant. Animation is CSS-driven.

### Sizes

| Label    | Container diameter | Track stroke | Arc stroke |
|----------|--------------------|--------------|------------|
| X-Tiny   | 16px               | ~3px         | ~3px       |
| Tiny     | 20px               | ~3px         | ~3px       |
| X-Small  | 24px               | ~4px         | ~4px       |
| Small    | 28px               | ~4px         | ~4px       |
| Medium   | 32px               | ~5px         | ~5px       | ← default
| Large    | 36px               | ~5px         | ~5px       |
| X-Large  | 40px               | ~5px         | ~5px       |
| Huge     | 44px               | ~5px         | ~5px       |

### Appearances

| Appearance    | Track color                    | Arc color   | Use on         |
|---------------|--------------------------------|-------------|----------------|
| Brand (default)| `#b4d6fa`                    | `#0f6cbd`   | Light surfaces |
| Inverted       | `rgba(255, 255, 255, 0.20)`  | `#ffffff`   | Dark/brand bg  |

New tokens:
- `colorBrandStroke1` = `#0f6cbd` (arc, light surface)
- `colorBrandStroke2Contrast` = `#b4d6fa` (track, light surface)
- `colorNeutralStrokeAlpha2` = `rgba(255, 255, 255, 0.20)` (track, dark/inverted surface)
- `colorNeutralStrokeOnBrand2` = `#ffffff` (arc, dark/inverted surface)

### Label Typography (size-paired)

| Sizes              | fontSize | fontWeight | lineHeight |
|--------------------|----------|------------|------------|
| X-Tiny → Small     | 14px     | 400        | 20px       |
| Medium → X-Large   | 16px     | 600        | 22px       |
| Huge               | 20px     | 600        | 28px       |

- Label gap: `paddingLeft: '8px'` (spacingHorizontalS)
- Label positions: `before` | `after` | `above` | `below`
- Layout direction for `before`/`after`: `flexDirection: 'row'`; for `above`/`below`: `flexDirection: 'column'`

### Animation Technique

The spinner uses an `overflow: hidden` clipping approach — **two overlapping circles** inside a fixed-size container:

1. **Track circle** (full ring, dim color) — static, never moves
2. **Arc circle** (full ring, brand color) — rotates continuously; only a portion is visible because the container clips it

```js
// @keyframes spinner-rotate {
//   from { transform: 'rotate(0deg)' }
//   to   { transform: 'rotate(360deg)' }
// }
// Timing: duration ~1.5s, easing: linear, iteration: infinite
```

The Figma JSX uses a `SpinnerBase` sub-layer where `SpinnerTail` wraps the arc circle inside a `SpinnerTailInner` with `animation-name: SpinnerTailAnimation`. The effective CSS is a continuous 360° rotation.

### Full Inline Style — Medium Brand Spinner

```js
// Outer wrapper (sets size, positions label)
const spinnerWrapperStyle = {
  display: 'inline-flex',
  flexDirection: 'row',      // 'column' for above/below label positions
  alignItems: 'center',
  gap: '0px',
}

// Spinner track container (clips the arc)
const spinnerContainerStyle = {
  position: 'relative',
  width: '32px',             // Medium = 32px; change per size
  height: '32px',
  flexShrink: 0,
}

// Track ring — full circle, dim color, never animates
const spinnerTrackStyle = {
  position: 'absolute',
  inset: '0',
  borderRadius: '10000px',
  border: '5px solid #b4d6fa',     // Brand track; Inverted: 'rgba(255,255,255,0.20)'
  boxSizing: 'border-box',
}

// Arc ring — full circle, brand color, rotates
// The container's border-radius clips most of the ring, showing only an arc
const spinnerArcStyle = {
  position: 'absolute',
  inset: '0',
  borderRadius: '10000px',
  border: '5px solid #0f6cbd',     // Brand arc; Inverted: '#ffffff'
  borderTopColor: 'transparent',   // hide top quarter to create "arc" appearance
  borderRightColor: 'transparent', // hide right quarter
  boxSizing: 'border-box',
  animation: 'spinnerRotate 1.5s linear infinite',
}

// Label (Medium → X-Large typography)
const spinnerLabelStyle = {
  paddingLeft: '8px',              // spacingHorizontalS; adjust for label position
  fontSize: '16px',
  fontWeight: 600,
  lineHeight: '22px',
  color: '#242424',                // colorNeutralForeground1 — use '#ffffff' on dark bg
}
```

> **Implementation note**: Because CSS `@keyframes` can't be inlined, define them once in `index.css` (the minimal reset file already in the project):
> ```css
> @keyframes spinnerRotate {
>   from { transform: rotate(0deg); }
>   to   { transform: rotate(360deg); }
> }
> ```
> Then reference `animation: 'spinnerRotate 1.5s linear infinite'` in the inline style object.

---

## 11b. Dropdown Listbox — Option Item States

> Covers the open listbox panel. Container values already in §11. This section adds the full state matrix for header rows, option rows, and the selected-checkmark slot.

### Container (repeated from §11 for quick ref)
```
background:   #ffffff
boxShadow:    '0 8px 16px rgba(0,0,0,.14), 0 0 2px rgba(0,0,0,.12)'
borderRadius: 4px
padding:      4px
gap:          2px   ← between items
```

### Header Row
```
height:        32px
paddingTop:    8px  paddingBottom: 8px
paddingLeft:   6px  paddingRight:  6px
typography:    12px / 600 / 16px lh
color:         #616161   (NeutralForeground3)
background:    none
```

### Option Row — Layout
```
height:       32px
paddingTop:   6px  paddingBottom: 6px  paddingLeft: 6px
inner gap:    4px  (flex row)
borderRadius: 4px

Slot order (with checkmarks mode):
  [checkmark 16×16 + paddingRight:2] → gap 4 → [icon 20×20] → gap 4 → [text]

Slot order (without checkmarks mode):
  [empty 0] → gap 4 → [icon 20×20] → gap 4 → [text]

Text inner padding: paddingBottom:2, paddingLeft:2, paddingRight:2
Typography:         14px / 400 / 20px lh
Icon inner shape:   14×14 at left:3, top:3  (within 20×20 slot)
```

### Option Row — State Matrix

| State | Item bg | Text & icon color | Checkmark (selected) |
|-------|---------|-------------------|----------------------|
| Rest | transparent | #424242 | bg #0F6CBD, no border |
| Hover | #F5F5F5 | #242424 | bg #115EA3, border 1px #424242 br:2 |
| Pressed | #E0E0E0 | #242424 | bg #0F548C, border 1px #424242 br:2 |
| Disabled | #ffffff | #BDBDBD | bg #BDBDBD, border 1px #BDBDBD br:2 |
| Focus | #ffffff | #424242 | bg #0F6CBD, border 1px #616161 br:2 |

> **Key insight**: The selected checkmark box has `borderRadius: 2` and gains a 1px border at every state EXCEPT rest. At rest it is a clean flat fill with no border.

### Unselected checkmark slot
At rest: an empty 16×16 flex div with no visible content (transparent).  
Do NOT show the glyph in grey — the Figma export colours the glyph to mark the slot shape but the intent is invisible/empty.

### Selected checkmark slot structure
```jsx
// 16×16 position:relative wrapper (paddingRight:2 on containing div)
{
  width: 16, height: 16, position: 'relative', borderRadius: 2,
  background: '#0F6CBD',            // or state-specific color
  border: '1px solid #424242',      // hover/pressed only; omit at rest; #616161 at focus; #BDBDBD at disabled
}
// White checkmark icon absolutely inside (CheckmarkFilled 16px)
// Glyph shape: 12.25×9 at left:2, top:3.25
```

### Focus ring on option items
Unlike Button/Checkbox where both rings are on a single element, the ListItem splits them:
```
Outer ring → on the item div itself:
  outline: '3px solid #ffffff'
  outlineOffset: '-3px'

Inner ring → on the inner content flex div:
  outline: '2px solid #000000'
  outlineOffset: '-2px'

Both elements: background: #ffffff, borderRadius: 4px
```

### New tokens confirmed
```
colorNeutralForeground2Hover    = #242424   (fg2 darkens to fg1 on hover)
colorNeutralForeground2Pressed  = #242424   (same)
colorNeutralForeground3Hover    = #424242   (fg3 darkens to fg2 on hover)
colorNeutralForeground3Pressed  = #424242   (same)
colorBrandBackground2Rest       = #EBF3FC   (light brand-tinted surface — e.g. selected item bg in some list styles)
colorBrandForeground2Rest       = #115EA3   (brand70 — secondary brand text/links)
```

### Quick implementation example (Medium, selected, Rest)
```jsx
// Item row
<div style={{
  height: 32, borderRadius: 4,
  display: 'flex', alignItems: 'center',
  paddingTop: 6, paddingBottom: 6, paddingLeft: 6,
  gap: 4,
}}>
  {/* Checkmark slot — selected */}
  <div style={{ paddingRight: 2 }}>
    <div style={{
      width: 16, height: 16, position: 'relative', borderRadius: 2,
      background: '#0F6CBD',
      // add border only at hover/pressed/focus
    }}>
      {/* CheckmarkFilled 16 icon, white, positioned left:2 top:3.25 */}
    </div>
  </div>
  {/* Content icon */}
  <div style={{ width: 20, height: 20, position: 'relative', overflow: 'hidden' }}>
    {/* Icon 14×14 at left:3 top:3, color #424242 */}
  </div>
  {/* Text */}
  <div style={{ paddingBottom: 2, paddingLeft: 2, paddingRight: 2,
                fontSize: 14, lineHeight: '20px', color: '#424242' }}>
    Option label
  </div>
</div>
```

---

## 13. Divider

> Simple 1px rule, horizontal or vertical, with optional center text label. No interactive states.

### Values
```
Line thickness:  1px
Line color:      #E0E0E0   (NeutralStroke1 / stroke-color)
Label text:      12px / 400 / 16px lh, color #424242
Label padding:   paddingLeft:12, paddingRight:12 (horizontal)
                 paddingTop:12, paddingBottom:12 (vertical)
Inset stub:      8px fixed (for start/end-aligned variants)
```

### Horizontal — 3 alignments
```jsx
// Center (default): line | label | line
<div style={{ display:'flex', alignItems:'center', alignSelf:'stretch' }}>
  <div style={{ flex:'1 1 0', height:1, background:'#E0E0E0' }} />
  <div style={{ paddingLeft:12, paddingRight:12, height:20,
                fontSize:12, lineHeight:'16px', color:'#424242' }}>Label</div>
  <div style={{ flex:'1 1 0', height:1, background:'#E0E0E0' }} />
</div>

// Start (label near left): 8px stub | label | flex line
<div style={{ display:'flex', alignItems:'center', alignSelf:'stretch' }}>
  <div style={{ width:8, height:1, background:'#E0E0E0' }} />
  <div style={{ paddingLeft:12, paddingRight:12, height:20,
                fontSize:12, lineHeight:'16px', color:'#424242' }}>Label</div>
  <div style={{ flex:'1 1 0', height:1, background:'#E0E0E0' }} />
</div>

// End (label near right): flex line | label | 8px stub
```

### Vertical — 3 alignments
Same pattern, rotated. Column flex container, lines use `width:1` instead of `height:1`.
```jsx
// Center vertical
<div style={{ display:'flex', flexDirection:'column', alignItems:'center', height:'100%' }}>
  <div style={{ width:1, flex:'1 1 0', background:'#E0E0E0' }} />
  <div style={{ paddingTop:12, paddingBottom:12,
                fontSize:12, lineHeight:'16px', color:'#424242' }}>Label</div>
  <div style={{ width:1, flex:'1 1 0', background:'#E0E0E0' }} />
</div>

// Start vertical: 8px stub (height:8) on top, flex line on bottom
// End vertical:   flex line on top, 8px stub (height:8) on bottom
```

### No-label variant
Simply `<div style={{ height:1, background:'#E0E0E0', alignSelf:'stretch' }} />` (horizontal) or `<div style={{ width:1, background:'#E0E0E0' }} />` (vertical). No label slot needed.

---

## 14. Dialog

> Modal overlay. Contains header (title + close), optional content slot, optional body text, and a footer with action buttons.

### Container
```
background:   #ffffff
borderRadius: 8px
padding:      24px
gap:          8px   (between sections)
boxShadow:    '0 0 8px rgba(0,0,0,.20), 0 32px 64px rgba(0,0,0,.24)'   ← shadow64
```

### Sizes
| Size | Width | minWidth | maxWidth | Button layout |
|------|-------|----------|----------|---------------|
| Large (default) | 600px | 480px | — | Buttons inline (row), gap 8 |
| Small | 320px | 320px | 479px | Buttons stacked (column), each full width |

### Title / header
```
flex row, gap: 8, alignItems: flex-start

Title:  flex:1, 20px / 600 / 28px lh, color #242424
Close:  28×28 outer container, paddingLeft:4
        → inner Subtle button: padding 6, Dismiss20Regular icon (20×20, icon shape 12×12 at left:4 top:4)
```

### Body text
```
14px / 400 / 20px lh, color #242424
marginTop via gap: 6 between body lines
```

### Footer
```
paddingTop: 4
justifyContent: space-between (left slot empty by default, right slot has buttons)

Large: buttons are a flex row, gap 8 → Primary + Secondary side by side
Small: buttons are a flex column, gap 8 → each button alignSelf:stretch (full width)
```

> Button styles are standard (see §1. Button). Primary = #0F6CBD bg, white text. Secondary = white bg, #D1D1D1 outline, #242424 text.

### Backdrop / scrim
```
position: fixed, inset: 0
background: rgba(0,0,0,0.4)   (approximate — exact value in node 9230-4720, JSX not provided)
z-index: above content, below dialog
```

### Quick implementation (Large)
```jsx
// Wrapper: fixed centered overlay
<div style={{ position:'fixed', inset:0, background:'rgba(0,0,0,0.4)',
              display:'flex', justifyContent:'center', alignItems:'center', zIndex:100 }}>
  <div style={{
    width:600, minWidth:480, padding:24, background:'#ffffff',
    borderRadius:8, display:'flex', flexDirection:'column', gap:8,
    boxShadow:'0 0 8px rgba(0,0,0,.20), 0 32px 64px rgba(0,0,0,.24)',
  }}>
    {/* Header */}
    <div style={{ display:'flex', gap:8, alignItems:'flex-start' }}>
      <div style={{ flex:1, fontSize:20, fontWeight:600, lineHeight:'28px', color:'#242424' }}>
        Dialog title
      </div>
      {/* Close button — 28×28 target */}
      <div style={{ width:28, height:28, paddingLeft:4, display:'flex', alignItems:'center' }}>
        {/* Subtle icon button, padding:6 → DismissRegular 20px */}
      </div>
    </div>
    {/* Body */}
    <div style={{ fontSize:14, lineHeight:'20px', color:'#242424' }}>
      Body text goes here.
    </div>
    {/* Footer */}
    <div style={{ paddingTop:4, display:'flex', justifyContent:'flex-end', gap:8 }}>
      {/* Primary button */}
      {/* Secondary button */}
    </div>
  </div>
</div>
```

---

## 15. Link

> Inline text link with optional trailing icon. Three appearance variants × five states.

### Typography (all sizes/appearances)
```
14px / 400 / 20px lh, fontFamily: Segoe UI
Gap between text and icon: 4px
Icon: 20×20 slot, inner shape 14×14 at left:3, top:3
```

### Underline behavior
```
Rest:     NO underline
Hover:    1px underline (borderTop on a sibling div below text)
Pressed:  1px underline
Focus:    double underline: height:3 div with borderTop:1px + borderBottom:1px (= 1px / 1px gap / 1px)
Disabled: NO underline
```

### State matrix — Brand appearance (default)
```
Rest:     color #115EA3  (BrandForegroundLink / brand70)   icon: Regular
Hover:    color #0F548C  (brand60)                         icon: Regular   + underline
Pressed:  color #0C3B5E  (brand50 — NEW TOKEN)             icon: Regular   + underline
Focus:    color #115EA3                                    icon: Regular   + double underline (black)
Disabled: color #BDBDBD                                    icon: Regular   no underline
```

### State matrix — Neutral appearance (for body text links)
```
Rest:     color #424242  (NeutralForeground2Link)          icon: Regular
Hover:    color #242424  (NeutralForeground2LinkHover)     icon: Filled    + underline
Pressed:  color #242424  (NeutralForeground2LinkPressed)   icon: Filled    + underline
Focus:    color #424242                                    icon: Regular   + double underline (black)
Disabled: color #BDBDBD                                    icon: Regular   no underline
```
> Neutral link switches to **Filled icon** theme at hover/pressed — Brand keeps Regular throughout.

### State matrix — Inverted appearance (for dark/brand backgrounds)
```
Rest:     color #ffffff                                    icon: Regular
Hover:    color #ffffff                                    icon: Filled    + white underline
Pressed:  color #ffffff                                    icon: Filled    + white underline
Focus:    color #ffffff                                    icon: Regular   + double underline (white)
Disabled: color #BDBDBD                                    icon: Regular   no underline
```

### Focus double-underline structure
```jsx
// Sibling div placed directly below the text span
<div style={{
  alignSelf: 'stretch',
  height: 3,
  borderTop: '1px solid #000000',    // #ffffff for inverted
  borderBottom: '1px solid #000000', // #ffffff for inverted
}} />
```

### New tokens
```
colorBrandForegroundLinkRest    = #115EA3  (brand70 — same as BrandForeground1)
colorBrandForegroundLinkHover   = #0F548C  (brand60)
colorBrandForegroundLinkPressed = #0C3B5E  (brand50 — NEW)
colorNeutralForeground2Link     = #424242  (rest — same as fg2)
colorNeutralForeground2LinkHover/Pressed = #242424  (darkens to fg1)
colorNeutralForegroundInvertedLink = #ffffff  (all interactive states)
```

### Quick implementation (Brand, Medium)
```jsx
<a style={{
  display:'inline-flex', alignItems:'flex-start', gap:4,
  textDecoration:'none', cursor:'pointer',
}}>
  <div style={{ display:'flex', flexDirection:'column' }}>
    <span style={{ fontSize:14, lineHeight:'20px', color:'#115EA3', fontFamily:'Segoe UI' }}>
      Link text
    </span>
    {/* hover/pressed: add <div style={{ height:3, borderTop:'1px solid #0F548C' }} /> */}
    {/* focus: add <div style={{ height:3, borderTop:'1px solid #000', borderBottom:'1px solid #000' }} /> */}
  </div>
  {/* Optional: Open20Regular icon, color matches text */}
</a>
```

---

## 12. Avatar

> Three content types: **Image** (circular photo), **Icon** (PersonRegular on grey disc), **Initials** (text on grey disc).  
> All share `borderRadius: 9999` (always circular). Background/foreground only apply to Icon and Initials types.

### Colors
```
Avatar background (Icon/Initials):  #E6E6E6   (var --Background)
Avatar foreground (icon glyph/text): #616161   (var --Foreground = NeutralForeground3)
Group ring separator:               #ffffff    (colorNeutralStrokeOnBrand1)
Default outline:                    rgba(255,255,255,0)  (transparent — invisible at rest)
```

### Sizes — stroke thickness
The outer `outline` and inner `border` are both transparent at rest but their thickness scales with size. They become visible (white) in stacked group mode.

| Size | Stroke px | Size | Stroke px |
|------|-----------|------|-----------|
| 16   | 1px | 48  | 2px |
| 20   | 1px | 56  | 3px |
| 24   | 1px | 64  | 4px |
| 28   | 1px | 72  | 4px |
| 32   | 1px | 96  | 4px |
| 36   | 2px | 120 | 4px |
| 40   | 2px | | |

### Initials typography by size
All initials: `fontFamily: 'Segoe UI', fontWeight: 600, color: '#616161', textAlign: 'center'`

| Size(s) | Font | Line-h | Max chars | Text `top` |
|---------|------|--------|-----------|------------|
| 16 | 10px | 14px | 1 | 1px |
| 20–24 | 10px | 14px | 2 | 3px / 5px |
| 28 | 12px | 16px | 2 | 6px |
| 32–48 | 14px | 20px | 2 | 6px / 8px / 10px / 14px |
| 56 | 16px | 22px | 2 | 17px |
| 64–72 | 20px | 28px | 2 | 18px / 22px |
| 96–120 | 24px | 32px | 2 | 32px / 44px |

> The text div is `position:absolute`, `width: [avatar size]`, centered horizontally at `left:0`.

### Icon (PersonRegular) slot — position within avatar
Icon slot is always `position:absolute`, centered. Slot size ≈ 50% of avatar diameter.

| Avatar | Icon slot | Icon offset (left/top) |
|--------|-----------|------------------------|
| 16 | 12×12 | 2 / 2 |
| 20 | 16×16 | 2 / 2 |
| 24 | 16×16 | 4 / 4 |
| 28 | 20×20 | 4 / 4 |
| 32 | 20×20 | 6 / 6 |
| 36 | 20×20 | 8 / 8 |
| 40 | 20×20 | 10 / 10 |
| 48 | 24×24 | 12 / 12 |
| 56 | 28×28 | 14 / 14 |
| 64 | 32×32 | 16 / 16 |
| 72 | 32×32 | 20 / 20 |
| 96 | 48×48 | 24 / 24 |
| 120 | 48×48 | 36 / 36 |

### Quick implementation example — 32px Initials avatar
```jsx
<div style={{
  width: 32, height: 32, position: 'relative',
  borderRadius: 9999,
  outline: '1px solid rgba(255,255,255,0)',  // transparent; becomes white in groups
  display: 'flex', justifyContent: 'center', alignItems: 'center',
}}>
  <div style={{
    width: 32, height: 32,
    background: '#E6E6E6',
    borderRadius: 9999,
    border: '1px solid rgba(255,255,255,0)',
  }} />
  <div style={{
    position: 'absolute', width: 32, left: 0, top: 6,
    textAlign: 'center',
    color: '#616161', fontSize: 14, fontFamily: 'Segoe UI',
    fontWeight: 600, lineHeight: '20px',
  }}>
    EW
  </div>
</div>
```

---

## 12b. Avatar — Pie (multi-person split)

The pie avatar splits one circular container into 2 or 4 quadrants, each showing a different person. A 2px white divider separates them.

### Structure — 2-split (left photo / right initials)
```
Outer wrapper: [size]×[size], borderRadius:9999, overflow:hidden, display:flex (row)

Left half:   width:[size/2], height:[size], overflow:hidden, display:flex, justifyContent:center, alignItems:center
  → <img width:[size] height:[size] />   (full-size image clipped to left half)

Right half:  width:[size/2], height:[size], position:relative, overflow:hidden
  → bg div [size]×[size] background:#E6E6E6   (full-width, clipped)
  → initials text: position:absolute, width:[size], left:-[size/4], top:[...], color:#616161

Vertical divider: position:absolute, width:2, height:[size], left:[size/2 - 1], top:0, background:#ffffff
```

### Structure — 4-split (photo top-left / initials top-right / icon bottom-left / icon bottom-right)
```
Outer wrapper: [size]×[size], borderRadius:9999, overflow:hidden, display:flex (row)

Left column:  width:[size/2], height:[size], overflow:hidden
  → full-size photo (clipped to left column only)

Top-right quadrant:  position:absolute, width:[size/2], height:[size/2], left:[size/2], top:0, overflow:hidden
  → bg #E6E6E6 + initials text

Bottom-right quadrant: position:absolute, width:[size/2], height:[size/2], left:[size/2], top:[size/2], overflow:hidden
  → bg #E6E6E6 + icon

Vertical divider:   position:absolute, width:2, height:[size],   left:[size/2 - 1], top:0, background:#ffffff
Horizontal divider: position:absolute, width:[size/2 + 1], height:2, left:[size/2 - 1], top:[size/2 - 1], background:#ffffff
```

---

## 12c. Avatar Group

### Spread (gap layout)
```
display: 'flex', alignItems: 'center', gap: 12
Each avatar: standard transparent outline
```

### Stacked (overlap layout)
```
display: 'flex', alignItems: 'center'  (no gap)
Each avatar: outline becomes visible — outline: '1px solid #ffffff'
             (NeutralStrokeOnBrand1 = white ring creates separation between overlapping circles)
Avatars have negative marginRight (or use overlap via negative margin) to stack
```

> In actual `<AvatarGroup>`, Fluent handles the overlap automatically. For inline style implementation, use `marginRight: -[size * 0.25]` on each item except the last, and ensure the white ring is visible.

### Overflow chip ("+N" indicator)
```
Same structure as Initials avatar, background: #E6E6E6, text: '+5' or '+N'
Font: same as Initials for that size
```

---

## 12d. Avatar — Presence Badge & Activity Ring

> Nodes 9324-7292 (presence badge) and 9324-7331 (activity ring) were referenced but JSX was not provided.  
> Document here when JSX is available.

**Presence badge position**: bottom-right corner of avatar, overlapping the circle edge.  
**Activity ring**: colored ring drawn around the avatar's outer edge.

---

## Usage Notes for Flow App

- **All values must be hardcoded** — no `tokens.*`, no `webLightTheme.*`
- **No CSS classes or Griffel** — inline styles only
- **Flow brand = purple** (`#6C5CF5`), not Fluent blue — use Fluent neutral tokens for chrome/scaffolding
- **Fluent blue** (`#0f6cbd`, brand80) is appropriate for "Open" buttons, links, external app references
- **Shadow16** is the standard card elevation for Flow panels
- **8px border radius** for Flow's own panels/windows (matches borderRadiusXLarge)
- **4px border radius** for buttons, inputs, badges (matches borderRadiusMedium)
