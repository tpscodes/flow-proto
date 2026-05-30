/**
 * Fluent Color System Icons — inline-style React (no Tailwind, no CSS classes)
 * Converted from Figma file cEmCdbHOUCEIxnsL2rsop8
 * All icons render at 20 × 20 px by default; pass size prop to override.
 * Image assets expire 7 days from generation — re-fetch from Figma if stale.
 */

/* ─── shared helpers ─────────────────────────────────────────── */

const IMG = { position: 'absolute', top: 0, right: 0, bottom: 0, left: 0, maxWidth: 'none', width: '100%', height: '100%', display: 'block' }

function Wrap({ size, children }) {
  return (
    <div style={{ position: 'relative', overflow: 'hidden', width: size, height: size, flexShrink: 0 }}>
      {children}
    </div>
  )
}

function L({ left = '50%', top = '50%', w, h, src }) {
  return (
    <div style={{ position: 'absolute', left, top, transform: 'translate(-50%,-50%)', width: w, height: h }}>
      <img src={src} alt="" style={IMG} />
    </div>
  )
}

/* ─── AddCircle ──────────────────────────────────────────────── */
export function AddCircle({ size = 20 }) {
  return (
    <Wrap size={size}>
      <L left="50%" top="50%" w={16} h={16} src="https://www.figma.com/api/mcp/asset/e8670caa-185b-4a71-b78b-5e363b6fb030" />
      <L left="50%" top="50%" w={8}  h={8}  src="https://www.figma.com/api/mcp/asset/29a6e61c-8530-4fc8-9d5d-306e25881b68" />
    </Wrap>
  )
}

/* ─── ApprovalsApp ───────────────────────────────────────────── */
export function ApprovalsApp({ size = 20 }) {
  return (
    <Wrap size={size}>
      <L left="calc(50% - 0.5px)" top="calc(50% - 0.5px)" w={15}  h={17} src="https://www.figma.com/api/mcp/asset/bff2e857-6749-4f90-8ebf-87f5c06532ca" />
      <L left="calc(50% + 0.25px)" top="50%"              w={7.5} h={6}  src="https://www.figma.com/api/mcp/asset/8047d413-c07e-4c59-aa7a-254fb46b0936" />
    </Wrap>
  )
}

/* ─── BuildingMultiple ───────────────────────────────────────── */
export function BuildingMultiple({ size = 20 }) {
  return (
    <Wrap size={size}>
      <L left="calc(50% - 3px)"    top="50%"               w={10}  h={16}  src="https://www.figma.com/api/mcp/asset/f51b6809-8a7a-48a9-a86b-e1a1a384ed13" />
      <L left="calc(50% - 4.75px)" top="calc(50% + 0.25px)" w={1.5} h={10.5} src="https://www.figma.com/api/mcp/asset/9d6c7d82-7afc-45c2-9a83-d010fef1f3b4" />
      <L left="calc(50% + 3px)"    top="calc(50% + 1.5px)"  w={10}  h={13}  src="https://www.figma.com/api/mcp/asset/d7d1b86f-7ea1-4d4e-af8a-72c087b67da1" />
      <L left="calc(50% + 3px)"    top="calc(50% + 6.5px)"  w={4}   h={3}   src="https://www.figma.com/api/mcp/asset/faddbba5-2c1e-4129-adc3-0d9a7bee0f02" />
      <L left="calc(50% + 3px)"    top="calc(50% + 0.25px)" w={5}   h={4.5} src="https://www.figma.com/api/mcp/asset/45ab9b4e-ffe8-4322-a861-14cf6b43d9ee" />
    </Wrap>
  )
}

/* ─── ChatBubblesQuestion ────────────────────────────────────── */
export function ChatBubblesQuestion({ size = 20 }) {
  return (
    <Wrap size={size}>
      <L left="calc(50% + 1.52px)" top="calc(50% + 1.56px)"  w={13.038} h={13.113} src="https://www.figma.com/api/mcp/asset/fa5210f0-393b-4145-9b13-d2070d3477bb" />
      <L left="calc(50% - 1.48px)" top="calc(50% - 1.44px)"  w={13.038} h={13.113} src="https://www.figma.com/api/mcp/asset/9eadebfe-2398-469b-9312-eef594f6be72" />
      <L left="calc(50% - 1.26px)" top="calc(50% - 1.19px)"  w={4.481}  h={7.624}  src="https://www.figma.com/api/mcp/asset/0e73f5b4-ab72-4963-b323-cd23ea5907ef" />
    </Wrap>
  )
}

/* ─── Beach ──────────────────────────────────────────────────── */
export function Beach({ size = 20 }) {
  return (
    <Wrap size={size}>
      <L left="calc(50% + 1.34px)" top="calc(50% + 0.18px)"  w={3.55}   h={5.217} src="https://www.figma.com/api/mcp/asset/158b3608-f042-4d51-8dea-f604a0aa2a46" />
      <L left="calc(50% - 0.5px)"  top="calc(50% + 4.51px)"  w={11.5}   h={5.974} src="https://www.figma.com/api/mcp/asset/23516034-778a-4c63-b1a2-3c6a704b5db1" />
      <L left="calc(50% - 0.49px)" top="calc(50% + 6.5px)"   w={16.376} h={3.505} src="https://www.figma.com/api/mcp/asset/f93837f4-d354-4828-a91a-d00f6ca5c4f2" />
      <L left="calc(50% + 3.08px)" top="calc(50% - 3.71px)"  w={9.937}  h={8.294} src="https://www.figma.com/api/mcp/asset/05ae582b-9a27-42e3-95ba-304ee9357eb2" />
      <L left="calc(50% + 3.38px)" top="calc(50% - 3.94px)"  w={4.767}  h={6.209} src="https://www.figma.com/api/mcp/asset/72ff17bd-630f-448b-93d9-48ab5a5b842b" />
    </Wrap>
  )
}

/* ─── ChatMultiple ───────────────────────────────────────────── */
export function ChatMultiple({ size = 20 }) {
  return (
    <Wrap size={size}>
      <L left="calc(50% + 1.52px)" top="calc(50% + 1.56px)" w={13.038} h={13.113} src="https://www.figma.com/api/mcp/asset/1040d7e1-32dd-4056-9b69-a6d1610d3ac9" />
      <L left="calc(50% - 1.48px)" top="calc(50% - 1.44px)" w={13.038} h={13.113} src="https://www.figma.com/api/mcp/asset/9d0862cb-c6ac-425f-9906-8833289cf9e5" />
    </Wrap>
  )
}

/* ─── BuildingPeople ─────────────────────────────────────────── */
export function BuildingPeople({ size = 20 }) {
  return (
    <Wrap size={size}>
      <L left="50%"                  top="50%"                  w={12}  h={16}  src="https://www.figma.com/api/mcp/asset/9c73917f-b7be-4871-8ada-5b9fd13dea0e" />
      <L left="calc(50% - 1.5px)"   top="calc(50% - 1.25px)"  w={5}   h={7.5} src="https://www.figma.com/api/mcp/asset/92e537a5-b217-4089-8737-ea5cc08cc8bb" />
      <L left="calc(50% + 6.75px)"  top="calc(50% + 6.5px)"   w={4.5} h={3}   src="https://www.figma.com/api/mcp/asset/54b388c7-8718-458e-ad2d-95983433362f" />
      <L left="calc(50% + 6.75px)"  top="calc(50% + 2.75px)"  w={2.5} h={2.5} src="https://www.figma.com/api/mcp/asset/c821ab02-983f-476c-a80a-a80d72cfba53" />
      <L left="calc(50% + 3px)"     top="calc(50% + 7px)"     w={6}   h={4}   src="https://www.figma.com/api/mcp/asset/03b3fcf5-e90f-4e97-929e-418753aa5fb6" />
      <L left="calc(50% + 3px)"     top="calc(50% + 2.25px)"  w={3.5} h={3.5} src="https://www.figma.com/api/mcp/asset/8fccfc7e-a2ac-4d0f-b328-f158bb8bcb4c" />
    </Wrap>
  )
}

/* ─── CalendarCheckmark ──────────────────────────────────────── */
export function CalendarCheckmark({ size = 20 }) {
  return (
    <Wrap size={size}>
      <L left="50%"               top="calc(50% + 1.5px)"  w={14} h={11} src="https://www.figma.com/api/mcp/asset/ce7a191d-b5ea-40ca-9d13-f8c7411619f9" />
      <L left="50%"               top="calc(50% - 5px)"    w={14} h={4}  src="https://www.figma.com/api/mcp/asset/d53ad3d0-a2fb-4b2c-97f7-94ff925b8a28" />
      <L left="calc(50% + 4.5px)" top="calc(50% + 4.5px)"  w={9}  h={9}  src="https://www.figma.com/api/mcp/asset/bed5862f-453b-432b-bec0-6cba0abb64b3" />
      <L left="calc(50% + 4.5px)" top="calc(50% + 4.5px)"  w={5}  h={4}  src="https://www.figma.com/api/mcp/asset/a048b6ac-5405-4ee0-babc-91702958bad0" />
    </Wrap>
  )
}

/* ─── Calendar ───────────────────────────────────────────────── */
export function Calendar({ size = 20 }) {
  return (
    <Wrap size={size}>
      <L left="50%" top="calc(50% + 1.5px)" w={14} h={11} src="https://www.figma.com/api/mcp/asset/07f6d0ae-b129-49a4-8d91-9a04b82c0a31" />
      <L left="50%" top="calc(50% + 1.5px)" w={14} h={11} src="https://www.figma.com/api/mcp/asset/972954ac-ba43-4eb5-9e70-63ca39841258" />
      {/* Color 2 — slightly clipped number area */}
      <div style={{ position: 'absolute', left: 'calc(50% - 4px)', top: 'calc(50% + 0.17px)', transform: 'translate(0,0)', width: 8, height: 5, overflow: 'hidden' }}>
        <img src="https://www.figma.com/api/mcp/asset/2c21a787-fb14-479e-8f08-ef8ae3f6b118" alt="" style={{ position: 'absolute', top: '-13.33%', left: '-16.67%', width: '133.34%', height: '153.33%', maxWidth: 'none', display: 'block' }} />
      </div>
      <L left="50%" top="calc(50% - 5px)" w={14} h={4} src="https://www.figma.com/api/mcp/asset/c8253268-cad3-4a97-80f0-d2aab72f2d04" />
    </Wrap>
  )
}

/* ─── CalendarClock ──────────────────────────────────────────── */
export function CalendarClock({ size = 20 }) {
  return (
    <Wrap size={size}>
      <L left="50%"               top="calc(50% + 1.5px)"  w={14}  h={11} src="https://www.figma.com/api/mcp/asset/aca04334-509d-47dd-88e7-3d7e2b722b19" />
      <L left="50%"               top="calc(50% - 5px)"    w={14}  h={4}  src="https://www.figma.com/api/mcp/asset/9527346a-69c4-4e2f-9d31-6bc0b235903d" />
      <L left="calc(50% + 4.5px)" top="calc(50% + 4.5px)"  w={9}   h={9}  src="https://www.figma.com/api/mcp/asset/322809e5-d8ff-48dc-a7e1-d04e38e3a872" />
      <L left="calc(50% + 5.25px)" top="calc(50% + 3.5px)" w={2.5} h={3}  src="https://www.figma.com/api/mcp/asset/8a8a5d45-a3ea-46a8-8fc9-a61047eedfa6" />
    </Wrap>
  )
}

/* ─── DataBarVerticalAscending ───────────────────────────────── */
export function DataBarVerticalAscending({ size = 20 }) {
  return (
    <Wrap size={size}>
      <L left="calc(50% + 5px)"  top="50%"                w={4} h={14} src="https://www.figma.com/api/mcp/asset/40f09259-ecc2-4965-bf0d-afb136306e76" />
      <L left="50%"              top="calc(50% + 1.5px)"  w={4} h={11} src="https://www.figma.com/api/mcp/asset/97d0c9f0-4b7b-43a8-bfc0-0cba1c83be7a" />
      <L left="calc(50% - 5px)" top="calc(50% + 3px)"    w={4} h={8}  src="https://www.figma.com/api/mcp/asset/b481ddfe-6fd1-4be2-93b6-6c71bef4cf01" />
    </Wrap>
  )
}

/* ─── DismissCircle ──────────────────────────────────────────── */
export function DismissCircle({ size = 20 }) {
  return (
    <Wrap size={size}>
      <L left="50%" top="50%" w={16} h={16} src="https://www.figma.com/api/mcp/asset/a8c7c7b8-a6db-4c74-90e3-ad2f64e85770" />
      <L left="50%" top="50%" w={6}  h={6}  src="https://www.figma.com/api/mcp/asset/1785ecf7-bef4-47e7-8831-54000edfe353" />
    </Wrap>
  )
}

/* ─── PeopleTeam ─────────────────────────────────────────────── */
export function PeopleTeam({ size = 20 }) {
  return (
    <Wrap size={size}>
      <L left="calc(50% + 5.5px)"  top="calc(50% + 2px)"   w={5} h={8}  src="https://www.figma.com/api/mcp/asset/194e11b7-d303-4008-85cb-306290984113" />
      <L left="calc(50% - 5.5px)"  top="calc(50% + 2px)"   w={5} h={8}  src="https://www.figma.com/api/mcp/asset/affbe016-80c1-49d6-8bcb-38461497c03c" />
      <L left="50%"                top="calc(50% + 3px)"   w={8} h={10} src="https://www.figma.com/api/mcp/asset/abab27ac-0618-4b0c-91bc-9b13c5f63409" />
      <L left="calc(50% + 5.5px)"  top="calc(50% - 5px)"   w={4} h={4}  src="https://www.figma.com/api/mcp/asset/adb3ce08-6f36-4e86-93e2-2448702d2f08" />
      <L left="calc(50% - 5.5px)"  top="calc(50% - 5px)"   w={4} h={4}  src="https://www.figma.com/api/mcp/asset/0cd64c1c-7832-464d-8835-67ec38ca2f1a" />
      <L left="50%"                top="calc(50% - 5.5px)" w={5} h={5}  src="https://www.figma.com/api/mcp/asset/e5977ad2-99d4-4e3f-8646-3a09924bae39" />
    </Wrap>
  )
}

/* ─── Document ───────────────────────────────────────────────── */
export function Document({ size = 20 }) {
  return (
    <Wrap size={size}>
      <L left="50%"                  top="50%"             w={12} h={16} src="https://www.figma.com/api/mcp/asset/ba320c76-91f0-470f-ab9e-16ae31502454" />
      <L left="calc(50% + 3.01px)"   top="calc(50% - 5px)" w={6}  h={6}  src="https://www.figma.com/api/mcp/asset/adc77d5b-bd96-4f11-b448-9e8f844015c3" />
    </Wrap>
  )
}

/* ─── Receipt ────────────────────────────────────────────────── */
export function Receipt({ size = 20 }) {
  return (
    <Wrap size={size}>
      <L left="calc(50% - 1.5px)"  top="50%"               w={11} h={14} src="https://www.figma.com/api/mcp/asset/a2c1b916-909b-4518-925f-893c327d6c35" />
      <L left="calc(50% - 1.5px)"  top="calc(50% - 0.5px)" w={5}  h={7}  src="https://www.figma.com/api/mcp/asset/20675d96-445e-40d6-8fe2-739209fc2d35" />
      <L left="calc(50% + 5.5px)"  top="calc(50% + 4.5px)" w={3}  h={5}  src="https://www.figma.com/api/mcp/asset/0996fdb4-fb8b-4c3a-85ea-f0dc0f9fd22e" />
    </Wrap>
  )
}

/* ─── Edit ───────────────────────────────────────────────────── */
export function Edit({ size = 20 }) {
  return (
    <Wrap size={size}>
      <L left="calc(50% + 0.23px)"  top="calc(50% - 0.24px)" w={12.459} h={12.442} src="https://www.figma.com/api/mcp/asset/de336d57-cb8b-490a-9982-399eeb6a0f31" />
      <L left="calc(50% - 4.84px)"  top="calc(50% + 4.84px)"  w={6.326}  h={6.327}  src="https://www.figma.com/api/mcp/asset/7ff5b1e0-460a-4b57-8dc8-dc51957208ac" />
      <L left="calc(50% + 4.42px)"  top="calc(50% - 4.42px)"  w={7.161}  h={7.161}  src="https://www.figma.com/api/mcp/asset/05bf5d01-0b38-4f67-9cb5-61d6a51228a9" />
      <L left="calc(50% + 3.18px)"  top="calc(50% - 3.19px)"  w={5.842}  h={5.825}  src="https://www.figma.com/api/mcp/asset/84b019e5-13c7-4fe8-ab93-9e08ec583d46" />
    </Wrap>
  )
}

/* ─── Alert (bell notification) ─────────────────────────────── */
export function Alert({ size = 20 }) {
  return (
    <Wrap size={size}>
      <L left="calc(50% - 0.01px)" top="calc(50% + 5px)"   w={6}      h={6}      src="https://www.figma.com/api/mcp/asset/7551abd2-a25a-45c2-902a-47aed351f945" />
      <L left="calc(50% - 0.01px)" top="calc(50% - 1.5px)" w={13.99}  h={13.005} src="https://www.figma.com/api/mcp/asset/5c47ec7e-00c7-47fa-b78c-33d4129b23e1" />
    </Wrap>
  )
}

/* ─── QuestionCircle ─────────────────────────────────────────── */
export function QuestionCircle({ size = 20 }) {
  return (
    <Wrap size={size}>
      <L left="50%"  top="50%"               w={16}  h={16}  src="https://www.figma.com/api/mcp/asset/2c0d2e59-e0f7-4f9a-a328-d0f1cfb0b05c" />
      <L left="50%"  top="calc(50% + 0.25px)" w={5}   h={9.5} src="https://www.figma.com/api/mcp/asset/85c1b79f-027e-4f3c-9767-6e79ce78837c" />
    </Wrap>
  )
}

/* ─── DocumentLock ───────────────────────────────────────────── */
export function DocumentLock({ size = 20 }) {
  return (
    <Wrap size={size}>
      <L left="50%"                  top="50%"               w={12}  h={16}  src="https://www.figma.com/api/mcp/asset/4f0c3a08-60b7-4892-8090-cd5ede529ace" />
      <L left="calc(50% + 3.01px)"   top="calc(50% - 5px)"   w={6}   h={6}   src="https://www.figma.com/api/mcp/asset/82e37373-5908-4edd-b346-68c85f663f3a" />
      <L left="calc(50% - 4.5px)"    top="calc(50% + 4.5px)"  w={7}   h={9}   src="https://www.figma.com/api/mcp/asset/2ff44e8a-e2a6-4484-83b2-c2c76096c14b" />
      <L left="calc(50% - 4.5px)"    top="calc(50% + 6px)"    w={1.5} h={1.5} src="https://www.figma.com/api/mcp/asset/372dfb08-8fe8-44de-9322-7b6957343b29" />
    </Wrap>
  )
}

/* ─── Apps (4-square grid) ───────────────────────────────────── */
export function Apps({ size = 20 }) {
  return (
    <Wrap size={size}>
      <L left="calc(50% - 3.25px)" top="calc(50% - 3.5px)"  w={7.5}  h={7}   src="https://www.figma.com/api/mcp/asset/6fef691a-f1ba-45b5-a2ce-c91981513078" />
      <L left="calc(50% + 3.5px)"  top="calc(50% + 3.25px)" w={7}    h={7.5} src="https://www.figma.com/api/mcp/asset/d0eab2be-d926-4fac-986d-913a4a162005" />
      <L left="calc(50% - 3.25px)" top="calc(50% + 3.25px)" w={7.5}  h={7.5} src="https://www.figma.com/api/mcp/asset/bfaf53bd-a052-4c64-abeb-bfa487240638" />
      <L left="calc(50% + 4px)"    top="calc(50% - 4px)"    w={7.998} h={7.998} src="https://www.figma.com/api/mcp/asset/3a08ca82-e190-4afe-930e-a4057a953f17" />
    </Wrap>
  )
}

/* ─── Checkbox ───────────────────────────────────────────────── */
export function Checkbox({ size = 20 }) {
  return (
    <Wrap size={size}>
      <L left="50%" top="50%"  w={14} h={14} src="https://www.figma.com/api/mcp/asset/a1764ee4-8634-4ca2-a86c-d14ebd5109ca" />
      <L left="50%" top="50%"  w={8}  h={6}  src="https://www.figma.com/api/mcp/asset/9e33b20a-8e77-4518-9c43-2416edc4e4bf" />
    </Wrap>
  )
}

/* ─── ErrorCircle ────────────────────────────────────────────── */
export function ErrorCircle({ size = 20 }) {
  return (
    <Wrap size={size}>
      <L left="50%" top="50%"  w={16}  h={16} src="https://www.figma.com/api/mcp/asset/04b3b048-6016-4ce5-8a84-8f4a17d412ef" />
      <L left="50%" top="50%"  w={1.5} h={8}  src="https://www.figma.com/api/mcp/asset/40ccc80d-167d-4c1c-aa73-2ff0bb4e126e" />
    </Wrap>
  )
}

/* ─── Building ───────────────────────────────────────────────── */
export function Building({ size = 20 }) {
  return (
    <Wrap size={size}>
      <L left="50%"               top="50%"              w={12}  h={16}  src="https://www.figma.com/api/mcp/asset/231fcd0f-a8e6-456c-a214-09b7cd8cb145" />
      <L left="calc(50% + 1.25px)" top="calc(50% + 6px)"  w={3.5} h={4}   src="https://www.figma.com/api/mcp/asset/b8c2c5c7-2107-4be1-bd7d-d7772502a2fc" />
      <L left="calc(50% - 1.5px)"  top="calc(50% + 6px)"  w={3}   h={4}   src="https://www.figma.com/api/mcp/asset/daf87851-f8db-44dc-b641-f53f1d4d002a" />
      <L left="calc(50% - 0.25px)" top="calc(50% - 1.25px)" w={7.5} h={7.5} src="https://www.figma.com/api/mcp/asset/f66f3bd3-ac71-4fed-b24e-a1e01402ad8a" />
    </Wrap>
  )
}

/* ─── History ────────────────────────────────────────────────── */
export function History({ size = 20 }) {
  return (
    <Wrap size={size}>
      <L left="calc(50% + 1.25px)" top="calc(50% - 1.75px)" w={4.5} h={5.5} src="https://www.figma.com/api/mcp/asset/ee23d273-54c7-4edd-8cd6-145bcf431ae3" />
      <L left="50%"                top="50%"                w={16}  h={16}  src="https://www.figma.com/api/mcp/asset/12d97a4c-6dbd-4a13-965d-3783822fba3d" />
    </Wrap>
  )
}

/* ─── DocumentAdd ────────────────────────────────────────────── */
export function DocumentAdd({ size = 20 }) {
  return (
    <Wrap size={size}>
      <L left="50%"                top="50%"                w={12} h={16} src="https://www.figma.com/api/mcp/asset/947f0baf-7132-4811-bb95-55a2c2c69b6e" />
      <L left="calc(50% + 3.01px)" top="calc(50% - 5px)"   w={6}  h={6}  src="https://www.figma.com/api/mcp/asset/2b621fe7-1c02-4510-b2e2-788450648e7f" />
      <L left="calc(50% - 4.5px)"  top="calc(50% + 4.5px)" w={9}  h={9}  src="https://www.figma.com/api/mcp/asset/691b17ba-0585-40c4-911f-6d12beae873b" />
      <L left="calc(50% - 4.49px)" top="calc(50% + 4.5px)" w={5}  h={5}  src="https://www.figma.com/api/mcp/asset/ebdfc90b-3f27-41f0-b235-bf50d365e064" />
    </Wrap>
  )
}

/* ─── Camera ─────────────────────────────────────────────────── */
export function Camera({ size = 20 }) {
  return (
    <Wrap size={size}>
      <L left="50%"                 top="calc(50% - 0.5px)" w={16} h={15} src="https://www.figma.com/api/mcp/asset/e7db3300-e217-4bf6-8110-4168cf4ea75e" />
      <L left="50%"                 top="50%"               w={8}  h={8}  src="https://www.figma.com/api/mcp/asset/2941ef67-960a-469f-a526-9ad190db20c4" />
      <L left="50%"                 top="50%"               w={6}  h={6}  src="https://www.figma.com/api/mcp/asset/d5f64ac6-0dc5-40a6-b1bd-e10e4294cdf8" />
      <L left="calc(50% + 5px)"     top="calc(50% - 3px)"   w={2}  h={2}  src="https://www.figma.com/api/mcp/asset/b33ff1c3-a9f3-4e5b-b2a9-742cb4a4e385" />
    </Wrap>
  )
}

/* ─── Library ────────────────────────────────────────────────── */
export function Library({ size = 20 }) {
  return (
    <Wrap size={size}>
      <L left="50%"                  top="50%"                w={16}     h={16}     src="https://www.figma.com/api/mcp/asset/a7c3c489-5b60-4fc4-91a3-1f4aa8f8df5a" />
      <L left="calc(50% - 0.75px)"   top="calc(50% - 2.34px)" w={14.498} h={5.311}  src="https://www.figma.com/api/mcp/asset/0c65b3d2-c5ec-4e10-8b3f-dfc9219c4778" />
    </Wrap>
  )
}

/* ─── Headset ────────────────────────────────────────────────── */
export function Headset({ size = 20 }) {
  return (
    <Wrap size={size}>
      <L left="calc(50% - 3.5px)"   top="calc(50% + 4.5px)"  w={5}  h={5}  src="https://www.figma.com/api/mcp/asset/0a06e504-d92b-4ee4-84b9-2bda91c98160" />
      <L left="50%"                  top="calc(50% + 6px)"    w={4}  h={4}  src="https://www.figma.com/api/mcp/asset/342d3c90-6db8-4cf4-8cef-81ac63e15229" />
      <L left="50%"                  top="calc(50% - 4.5px)"  w={12} h={7}  src="https://www.figma.com/api/mcp/asset/e5bb892c-8263-4e90-ba91-c23c665b71e6" />
      <L left="50%"                  top="calc(50% + 0.5px)"  w={10} h={5}  src="https://www.figma.com/api/mcp/asset/4e0b4e1d-1e6c-4361-86de-83077f8f7d3e" />
      <L left="50%"                  top="calc(50% + 0.5px)"  w={12} h={5}  src="https://www.figma.com/api/mcp/asset/2c17502a-1267-4964-8d95-d0761a4337fe" />
    </Wrap>
  )
}

/* ─── DocumentFolder ─────────────────────────────────────────── */
export function DocumentFolder({ size = 20 }) {
  return (
    <Wrap size={size}>
      <L left="calc(50% + 1px)"    top="calc(50% + 0.5px)"  w={10} h={13} src="https://www.figma.com/api/mcp/asset/eb91f367-6846-489f-8f2f-3f601de8cd94" />
      <L left="calc(50% - 1px)"    top="calc(50% - 0.5px)"  w={10} h={15} src="https://www.figma.com/api/mcp/asset/10c98ebf-2993-47d0-9729-904e557246f3" />
      <L left="50%"                top="calc(50% + 2.5px)"  w={14} h={11} src="https://www.figma.com/api/mcp/asset/a43da809-2aa4-48af-a721-82ca4c77490b" />
    </Wrap>
  )
}

/* ─── Food ───────────────────────────────────────────────────── */
export function Food({ size = 20 }) {
  return (
    <Wrap size={size}>
      <L left="calc(50% + 3.75px)" top="50%"                w={5.5} h={16} src="https://www.figma.com/api/mcp/asset/249e4bc1-4cef-4d46-ac92-89ed80aa4405" />
      <L left="calc(50% - 3.5px)"  top="50%"                w={6}   h={16} src="https://www.figma.com/api/mcp/asset/f4926bb6-ae11-4b2d-a50b-6599dcb2340e" />
    </Wrap>
  )
}

/* ─── Org ────────────────────────────────────────────────────── */
export function Org({ size = 20 }) {
  return (
    <Wrap size={size}>
      <L left="50%"                 top="calc(50% + 0.25px)" w={10} h={6.5} src="https://www.figma.com/api/mcp/asset/984a761f-9dc0-4b12-8ce5-0dd7d96cec7c" />
      <L left="calc(50% - 4.25px)"  top="calc(50% + 5px)"    w={6}  h={6}   src="https://www.figma.com/api/mcp/asset/995cb2fb-70d3-4f5b-8607-1e490d639b98" />
      <L left="calc(50% + 4.25px)"  top="calc(50% + 5px)"    w={6}  h={6}   src="https://www.figma.com/api/mcp/asset/7315448a-e05b-4dad-b922-c3c8fc89e0dd" />
      <L left="50%"                 top="calc(50% - 5px)"    w={6}  h={6}   src="https://www.figma.com/api/mcp/asset/d65296e5-89ee-4c04-9ad8-301c582d2ae4" />
    </Wrap>
  )
}

/* ─── People ─────────────────────────────────────────────────── */
export function People({ size = 20 }) {
  return (
    <Wrap size={size}>
      <L left="calc(50% + 4.5px)"   top="calc(50% + 3.25px)" w={8}   h={4.5} src="https://www.figma.com/api/mcp/asset/af50b7f7-47bf-4350-ac53-6c2705ad50d3" />
      <L left="calc(50% - 3.25px)"  top="calc(50% + 4px)"    w={10.5} h={6}   src="https://www.figma.com/api/mcp/asset/90b25d05-d92d-47a9-9ca8-e5ea27d221ab" />
      <L left="calc(50% + 4.5px)"   top="calc(50% - 2.5px)"  w={5}   h={5}   src="https://www.figma.com/api/mcp/asset/f4bedf54-e5f6-481c-859d-167d4de420c1" />
      <L left="calc(50% - 3.25px)"  top="calc(50% - 3.25px)" w={6.5} h={6.5} src="https://www.figma.com/api/mcp/asset/d02dc3b0-9a98-4186-8025-e07b3c0cd363" />
    </Wrap>
  )
}

/* ─── ArrowTrendingLines ─────────────────────────────────────── */
export function ArrowTrendingLines({ size = 20 }) {
  return (
    <Wrap size={size}>
      <L left="50%"                 top="calc(50% + 3.5px)"   w={14}   h={9}   src="https://www.figma.com/api/mcp/asset/1abdf646-0be0-41b9-b4e4-b5e38685fcea" />
      <L left="calc(50% + 0.25px)"  top="calc(50% - 3.25px)"  w={15.5} h={9.5} src="https://www.figma.com/api/mcp/asset/f3722462-922c-452d-85d3-c677b0296324" />
    </Wrap>
  )
}

/* ─── CalendarPeople ─────────────────────────────────────────── */
export function CalendarPeople({ size = 20 }) {
  return (
    <Wrap size={size}>
      <L left="50%"                  top="calc(50% + 1.5px)"  w={14}  h={11}  src="https://www.figma.com/api/mcp/asset/a53259d7-7e72-4b2b-b90b-ee20f9414fe1" />
      <L left="50%"                  top="calc(50% - 5px)"    w={14}  h={4}   src="https://www.figma.com/api/mcp/asset/25b77e02-8348-4dd4-a6fa-b73bcef6555b" />
      <L left="calc(50% + 6.75px)"   top="calc(50% + 6.5px)"  w={4.5} h={3}   src="https://www.figma.com/api/mcp/asset/8a144cdc-1000-41ca-bce7-54859aa373ac" />
      <L left="calc(50% + 3px)"      top="calc(50% + 7px)"    w={6}   h={4}   src="https://www.figma.com/api/mcp/asset/0a62a776-1a56-431c-921f-fd530d583e55" />
      <L left="calc(50% + 6.75px)"   top="calc(50% + 2.75px)" w={2.5} h={2.5} src="https://www.figma.com/api/mcp/asset/16bf7629-3829-4770-92ec-928bd0022072" />
      <L left="calc(50% + 3px)"      top="calc(50% + 2.25px)" w={3.5} h={3.5} src="https://www.figma.com/api/mcp/asset/02a57780-ded6-4b54-81c2-21a216ec07e5" />
    </Wrap>
  )
}

/* ─── Headphones ─────────────────────────────────────────────── */
export function Headphones({ size = 20 }) {
  return (
    <Wrap size={size}>
      <L left="50%"  top="calc(50% - 2.5px)"  w={16} h={11} src="https://www.figma.com/api/mcp/asset/1d53cde5-a21a-4eaa-b470-d684dba75996" />
      <L left="50%"  top="calc(50% + 4.5px)"  w={16} h={7}  src="https://www.figma.com/api/mcp/asset/1bcc7352-6a46-4faf-9a16-2b3c5bdb88a6" />
      <L left="50%"  top="calc(50% + 4.5px)"  w={12} h={7}  src="https://www.figma.com/api/mcp/asset/a566cf00-df2a-4b08-8f9a-9c5bda579103" />
    </Wrap>
  )
}

/* ─── PersonAvailable ────────────────────────────────────────── */
export function PersonAvailable({ size = 20 }) {
  return (
    <Wrap size={size}>
      <L left="50%"                top="calc(50% + 4.5px)"  w={14} h={7}  src="https://www.figma.com/api/mcp/asset/9d81d852-fc72-4e8a-bfa7-54778ba800c2" />
      <L left="50%"                top="calc(50% - 4px)"    w={8}  h={8}  src="https://www.figma.com/api/mcp/asset/717dfb9d-6bc4-49e8-aee8-cebc08de884d" />
      <L left="calc(50% + 4.5px)"  top="calc(50% + 4.5px)"  w={9}  h={9}  src="https://www.figma.com/api/mcp/asset/33486e0f-9d22-4749-99ce-f856fa77b2f1" />
      <L left="calc(50% + 4.5px)"  top="calc(50% + 4.5px)"  w={5}  h={4}  src="https://www.figma.com/api/mcp/asset/e63986a7-9a54-4c11-9afa-3994cd96f5c4" />
    </Wrap>
  )
}

/* ─── Poll ───────────────────────────────────────────────────── */
export function Poll({ size = 20 }) {
  return (
    <Wrap size={size}>
      <L left="50%"                top="50%"                w={4} h={16} src="https://www.figma.com/api/mcp/asset/30987e6f-a652-4edf-ad80-5414b514b35a" />
      <L left="calc(50% + 6px)"    top="calc(50% + 2px)"    w={4} h={12} src="https://www.figma.com/api/mcp/asset/e6ec7165-5304-4149-8d19-ead9ca890ffe" />
      <L left="calc(50% - 6px)"    top="calc(50% + 4px)"    w={4} h={8}  src="https://www.figma.com/api/mcp/asset/34358dfa-1719-42ba-8247-f90b6f98d92d" />
    </Wrap>
  )
}

/* ─── Mail ───────────────────────────────────────────────────── */
export function Mail({ size = 20 }) {
  return (
    <Wrap size={size}>
      <L left="50%"  top="calc(50% + 1.5px)"  w={16} h={11} src="https://www.figma.com/api/mcp/asset/403048f7-abb9-4308-b059-c57707f9485d" />
      <L left="50%"  top="calc(50% - 2px)"    w={16} h={8}  src="https://www.figma.com/api/mcp/asset/2cf028b1-a221-431d-8b6c-8879ab34ba88" />
    </Wrap>
  )
}

/* ─── MailMultiple ───────────────────────────────────────────── */
export function MailMultiple({ size = 20 }) {
  return (
    <Wrap size={size}>
      <L left="calc(50% + 1px)"   top="calc(50% + 1px)"    w={14} h={12}  src="https://www.figma.com/api/mcp/asset/5196cdf1-8350-49c9-851f-28d27716a9a1" />
      <L left="calc(50% - 1px)"   top="calc(50% + 0.25px)" w={14} h={9.5} src="https://www.figma.com/api/mcp/asset/598927bc-ecb3-450d-8741-911f16fa9455" />
      <L left="calc(50% - 1px)"   top="calc(50% - 3.5px)"  w={14} h={7}   src="https://www.figma.com/api/mcp/asset/7cb011b1-fb63-46e5-a2c0-a14da17ad9fe" />
    </Wrap>
  )
}

/* ─── ChatMore ───────────────────────────────────────────────── */
export function ChatMore({ size = 20 }) {
  return (
    <Wrap size={size}>
      <L left="50%"  top="50%"  w={16} h={16} src="https://www.figma.com/api/mcp/asset/22a70110-4894-4458-af2f-0cc245c14e33" />
      <L left="50%"  top="50%"  w={6}  h={4}  src="https://www.figma.com/api/mcp/asset/bfd6f68a-64eb-42c5-938c-3d5a35f43573" />
    </Wrap>
  )
}

/* ─── PeopleHome ─────────────────────────────────────────────── */
export function PeopleHome({ size = 20 }) {
  return (
    <Wrap size={size}>
      <L left="50%"                top="calc(50% + 4.5px)"  w={14} h={7}     src="https://www.figma.com/api/mcp/asset/84730805-e77b-462d-8510-4dc8b9010a57" />
      <L left="50%"                top="calc(50% - 4px)"    w={8}  h={8}     src="https://www.figma.com/api/mcp/asset/0fe1a654-add1-4cb1-b551-d066b65498ed" />
      <L left="calc(50% + 5.5px)"  top="calc(50% + 7px)"    w={3}  h={4}     src="https://www.figma.com/api/mcp/asset/dce07d71-e942-43cd-af69-a3d17dff77c0" />
      <L left="calc(50% + 5.5px)"  top="calc(50% + 5.58px)" w={7}  h={6.841} src="https://www.figma.com/api/mcp/asset/a00cad29-76a4-4493-a5a5-ee7bdc90c0bc" />
      <L left="calc(50% + 5.5px)"  top="calc(50% + 3.25px)" w={9}  h={4.508} src="https://www.figma.com/api/mcp/asset/07a4a339-04e3-485a-8874-f959774721b5" />
    </Wrap>
  )
}

/* ─── Home ───────────────────────────────────────────────────── */
export function Home({ size = 20 }) {
  return (
    <Wrap size={size}>
      <L left="50%"  top="calc(50% + 4px)"  w={6}  h={6}  src="https://www.figma.com/api/mcp/asset/561f90df-6000-4de0-8860-2cf76cf37d43" />
      <L left="50%"  top="50%"              w={14} h={14} src="https://www.figma.com/api/mcp/asset/ef0afae9-0247-4046-b14b-2009fdd44c09" />
      <L left="50%"  top="calc(50% - 4px)"  w={16} h={8}  src="https://www.figma.com/api/mcp/asset/1fd50ac7-9c58-44e4-89cf-1ae3c1c157ff" />
    </Wrap>
  )
}

/* ─── Mic ────────────────────────────────────────────────────── */
export function Mic({ size = 20 }) {
  return (
    <Wrap size={size}>
      <L left="50%"  top="calc(50% + 3.75px)"  w={12} h={9.5} src="https://www.figma.com/api/mcp/asset/e3a4091d-4aef-4814-8349-6eb24958cf6a" />
      <L left="50%"  top="calc(50% - 2.5px)"   w={6}  h={11}  src="https://www.figma.com/api/mcp/asset/2108d309-c1d8-47ae-9d6a-9a0da92665df" />
    </Wrap>
  )
}

/* ─── Person ─────────────────────────────────────────────────── */
export function Person({ size = 20 }) {
  return (
    <Wrap size={size}>
      <L left="50%"  top="calc(50% + 4.5px)"  w={14} h={7}  src="https://www.figma.com/api/mcp/asset/33a23f15-9195-4c0e-ba95-a24ea172341a" />
      <L left="50%"  top="calc(50% - 4px)"    w={8}  h={8}  src="https://www.figma.com/api/mcp/asset/f63deb9d-d340-4984-bb1b-4c065fa95bea" />
    </Wrap>
  )
}

/* ─── GlobeShield ────────────────────────────────────────────── */
export function GlobeShield({ size = 20 }) {
  return (
    <Wrap size={size}>
      <L left="50%"                top="50%"                w={16}     h={16}    src="https://www.figma.com/api/mcp/asset/58aba95a-5a7b-4256-a12c-d632da66a362" />
      <L left="50%"                top="50%"                w={15.496} h={16}    src="https://www.figma.com/api/mcp/asset/5dfb2d94-0b9b-4214-823b-2871f1ce1aca" />
      <L left="calc(50% + 5px)"    top="calc(50% + 3.96px)" w={8}      h={9.918} src="https://www.figma.com/api/mcp/asset/931cc104-b7a7-4842-9683-eed2514d16d9" />
    </Wrap>
  )
}

/* ─── BuildingStore ──────────────────────────────────────────── */
export function BuildingStore({ size = 20 }) {
  return (
    <Wrap size={size}>
      <L left="50%"                  top="calc(50% + 2.5px)"  w={14}  h={11} src="https://www.figma.com/api/mcp/asset/d21386b6-4818-46e7-8057-20ba0b778d76" />
      <L left="calc(50% - 2.5px)"    top="calc(50% + 4.5px)"  w={5}   h={7}  src="https://www.figma.com/api/mcp/asset/22e5c09e-e5eb-4a6d-830f-60fecc6d6ad2" />
      <L left="calc(50% + 3px)"      top="calc(50% + 3px)"    w={4}   h={4}  src="https://www.figma.com/api/mcp/asset/48897db6-4329-4ea0-a46d-1aa46d5ef5ff" />
      <L left="calc(50% - 4.75px)"   top="calc(50% - 4px)"    w={6.5} h={8}  src="https://www.figma.com/api/mcp/asset/aa05dffc-d552-4af9-b079-c78a66517302" />
      <L left="calc(50% + 4.75px)"   top="calc(50% - 4px)"    w={6.5} h={8}  src="https://www.figma.com/api/mcp/asset/a583076c-f6a9-49bc-917e-1c4780399496" />
      <L left="50%"                  top="calc(50% - 4px)"    w={6}   h={8}  src="https://www.figma.com/api/mcp/asset/8bef1ab6-952d-4217-8dd2-ef11b6f38291" />
    </Wrap>
  )
}

/* ─── GameChat ───────────────────────────────────────────────── */
export function GameChat({ size = 20 }) {
  return (
    <Wrap size={size}>
      <L left="calc(50% - 2px)"   top="calc(50% - 3px)"    w={12}  h={12}    src="https://www.figma.com/api/mcp/asset/1130e965-ef30-467c-a94b-13d6182c96c5" />
      <L left="calc(50% - 2px)"   top="calc(50% - 3px)"    w={4}   h={3}     src="https://www.figma.com/api/mcp/asset/20bed1ae-fb52-4e20-82ef-e42b94df616c" />
      <L left="calc(50% + 2.5px)" top="calc(50% + 4.5px)"  w={13}  h={9.005} src="https://www.figma.com/api/mcp/asset/10ae6dfe-9867-4115-b08e-f45f2aa9354e" />
      <L left="calc(50% + 2.5px)" top="calc(50% + 3.25px)" w={1.5} h={1.5}   src="https://www.figma.com/api/mcp/asset/86a8c3c7-ee84-4648-9629-430df0c63275" />
    </Wrap>
  )
}

/* ─── CalendarCancel ─────────────────────────────────────────── */
export function CalendarCancel({ size = 20 }) {
  return (
    <Wrap size={size}>
      <L left="50%"                top="calc(50% + 1.5px)"  w={14} h={11} src="https://www.figma.com/api/mcp/asset/1ddc27ff-f3c7-4366-a426-6107916ef067" />
      <L left="50%"                top="calc(50% - 5px)"    w={14} h={4}  src="https://www.figma.com/api/mcp/asset/428f6def-12da-47b2-af8f-34d42ec73105" />
      <L left="calc(50% + 4.5px)"  top="calc(50% + 4.5px)"  w={9}  h={9}  src="https://www.figma.com/api/mcp/asset/8d793424-b6cd-47ba-a18b-7707b1a0c337" />
      <L left="calc(50% + 4.5px)"  top="calc(50% + 4.5px)"  w={4}  h={4}  src="https://www.figma.com/api/mcp/asset/9c9acca3-e6a3-41b2-a417-becc0dbad3e7" />
    </Wrap>
  )
}

/* ─── Pin ────────────────────────────────────────────────────── */
export function Pin({ size = 20 }) {
  return (
    <Wrap size={size}>
      <L left="calc(50% - 4.38px)"  top="calc(50% + 4.38px)"  w={5.25}   h={5.25}   src="https://www.figma.com/api/mcp/asset/66c33f92-b38c-4311-81d1-dc50edc1b763" />
      <L left="calc(50% + 0.68px)"  top="calc(50% - 0.68px)"  w={14.579} h={14.579} src="https://www.figma.com/api/mcp/asset/719b8c56-e46b-4129-954d-efc7bbc6b390" />
    </Wrap>
  )
}

/* ─── Shifts ─────────────────────────────────────────────────── */
export function Shifts({ size = 20 }) {
  return (
    <Wrap size={size}>
      <L left="50%"               top="50%"                w={14} h={14} src="https://www.figma.com/api/mcp/asset/e5ec858c-33bc-48d3-99c0-0dd79700e8af" />
      <L left="calc(50% + 1px)"   top="calc(50% - 1.5px)"  w={4}  h={5}  src="https://www.figma.com/api/mcp/asset/24b89deb-a47b-484f-b930-5a56ed2fc87c" />
    </Wrap>
  )
}

/* ─── ScanPerson ─────────────────────────────────────────────── */
export function ScanPerson({ size = 20 }) {
  return (
    <Wrap size={size}>
      <L left="50%"  top="calc(50% + 5.5px)"  w={12} h={3}  src="https://www.figma.com/api/mcp/asset/79b36cd7-186e-4bf3-b394-340071a8902b" />
      <L left="50%"  top="calc(50% - 1.5px)"  w={7}  h={7}  src="https://www.figma.com/api/mcp/asset/65d1b2e6-8810-4dd4-862e-4ba3bb593405" />
      <L left="50%"  top="50%"                w={16} h={16} src="https://www.figma.com/api/mcp/asset/2d56dcde-fe78-4b5a-badd-8a786d79d770" />
    </Wrap>
  )
}

/* ─── ScanType ───────────────────────────────────────────────── */
export function ScanType({ size = 20 }) {
  return (
    <Wrap size={size}>
      <L left="50%"  top="50%"  w={8}  h={8}  src="https://www.figma.com/api/mcp/asset/5cf31156-c560-4546-8237-60d5d4b69472" />
      <L left="50%"  top="50%"  w={16} h={16} src="https://www.figma.com/api/mcp/asset/de8c155d-6a78-4d70-be05-855ebcf6cd41" />
    </Wrap>
  )
}

/* ─── SearchVisual ───────────────────────────────────────────── */
export function SearchVisual({ size = 20 }) {
  return (
    <Wrap size={size}>
      <L left="50%"                top="50%"                w={16} h={16} src="https://www.figma.com/api/mcp/asset/cc75da86-0863-4ad7-8d7d-23db0c3d819a" />
      <L left="calc(50% - 1px)"    top="calc(50% - 1px)"    w={6}  h={6}  src="https://www.figma.com/api/mcp/asset/dda3afca-df87-46a4-b8b4-2a90584901eb" />
    </Wrap>
  )
}

/* ─── Shield ─────────────────────────────────────────────────── */
export function Shield({ size = 20 }) {
  return (
    <Wrap size={size}>
      <L left="50%"  top="50%"  w={14} h={16} src="https://www.figma.com/api/mcp/asset/9558ffbc-d464-4328-97bd-a82855bf7b9c" />
    </Wrap>
  )
}

/* ─── ShieldCheckmark ────────────────────────────────────────── */
export function ShieldCheckmark({ size = 20 }) {
  return (
    <Wrap size={size}>
      <L left="50%"                  top="50%"                  w={14} h={16} src="https://www.figma.com/api/mcp/asset/9f96dead-609a-4c5a-a420-1f42d3f94bd3" />
      <L left="calc(50% + 4.5px)"   top="calc(50% + 4.5px)"   w={9}  h={9}  src="https://www.figma.com/api/mcp/asset/aba5a60f-bc3f-4e96-9298-c6970a273eb9" />
      <L left="calc(50% + 4.5px)"   top="calc(50% + 4.5px)"   w={5}  h={4}  src="https://www.figma.com/api/mcp/asset/e51abe75-1705-47f1-a382-b8e07f6c759b" />
    </Wrap>
  )
}

/* ─── TextEditStyle ──────────────────────────────────────────── */
export function TextEditStyle({ size = 20 }) {
  return (
    <Wrap size={size}>
      <L left="calc(50% - 4px)"    top="calc(50% - 3px)"    w={8.5}   h={10.501} src="https://www.figma.com/api/mcp/asset/99b50dd5-0cff-426d-aabf-f4999a58a116" />
      <L left="calc(50% + 1.48px)" top="calc(50% + 2.53px)" w={8.793} h={8.821}  src="https://www.figma.com/api/mcp/asset/b2e4448a-8ec7-4146-a326-9950c29d1991" />
      <L left="calc(50% - 1.79px)" top="calc(50% + 5.8px)"  w={4.409} h={4.38}   src="https://www.figma.com/api/mcp/asset/bf513f29-fe64-4d7a-b623-319b94eec0fc" />
      <L left="calc(50% + 5.24px)" top="calc(50% - 1.24px)" w={5.44}  h={5.446}  src="https://www.figma.com/api/mcp/asset/553984e7-6dc4-4e10-8e3d-4017b512f070" />
      <L left="calc(50% + 4.36px)" top="calc(50% - 0.37px)" w={4.445} h={4.449}  src="https://www.figma.com/api/mcp/asset/602726ce-623c-46cf-8f95-1d49e6db03ec" />
    </Wrap>
  )
}

/* ─── Vault ──────────────────────────────────────────────────── */
export function Vault({ size = 20 }) {
  return (
    <Wrap size={size}>
      <L left="50%"                top="50%"  w={16} h={12} src="https://www.figma.com/api/mcp/asset/d163b4eb-bbf6-49c5-b9b1-438b6866eab0" />
      <L left="50%"                top="50%"  w={16} h={12} src="https://www.figma.com/api/mcp/asset/7a01832f-9d71-492d-bd53-3464c60f23d8" />
      <L left="calc(50% + 2px)"   top="50%"  w={5}  h={5}  src="https://www.figma.com/api/mcp/asset/1d789b1c-e4bc-42c7-9944-1ff0e12948af" />
      <L left="calc(50% - 4.5px)" top="50%"  w={1}  h={6}  src="https://www.figma.com/api/mcp/asset/5ee07eae-35ed-44ae-aae1-40aab5868514" />
    </Wrap>
  )
}

/* ─── Video ──────────────────────────────────────────────────── */
export function Video({ size = 20 }) {
  return (
    <Wrap size={size}>
      <L left="calc(50% + 3.6px)"  top="50%"                w={8.8}   h={10.001} src="https://www.figma.com/api/mcp/asset/a0cf9d2d-1813-4993-8fb8-27fc2b02d902" />
      <L left="calc(50% + 3.6px)"  top="50%"                w={8.8}   h={10.001} src="https://www.figma.com/api/mcp/asset/a2448caa-3d29-43dd-a6bb-860fee923271" />
      <L left="calc(50% - 2.5px)"  top="50%"                w={11.002} h={12.002} src="https://www.figma.com/api/mcp/asset/05e2b13d-fe51-4a65-9708-0be7ea66fee0" />
      <L left="calc(50% - 2.5px)"  top="calc(50% + 2px)"   w={9}     h={4}      src="https://www.figma.com/api/mcp/asset/dd657b76-f3b0-4b23-92aa-bdd69865c3dc" />
      <L left="calc(50% - 2.5px)"  top="calc(50% + 2px)"   w={7}     h={2}      src="https://www.figma.com/api/mcp/asset/67d5eff0-2a31-4e26-8a80-b34703e88ca2" />
    </Wrap>
  )
}

/* ─── Warning ────────────────────────────────────────────────── */
export function Warning({ size = 20 }) {
  return (
    <Wrap size={size}>
      <L left="50%"  top="calc(50% - 0.5px)"   w={16.007} h={15.001} src="https://www.figma.com/api/mcp/asset/f1772cf8-e89f-4b4d-811f-e65b1f10919b" />
      <L left="50%"  top="calc(50% + 0.75px)"  w={1.5}    h={7.5}    src="https://www.figma.com/api/mcp/asset/18bce11e-c0e7-4d77-ba80-1601dcc7a1ca" />
    </Wrap>
  )
}

/* ─── Wrench ─────────────────────────────────────────────────── */
export function Wrench({ size = 20 }) {
  return (
    <Wrap size={size}>
      <L left="50%"  top="calc(50% + 0.01px)"  w={16.004} h={16.013} src="https://www.figma.com/api/mcp/asset/89975db1-0d46-4f0e-955c-aef4826a7234" />
    </Wrap>
  )
}
