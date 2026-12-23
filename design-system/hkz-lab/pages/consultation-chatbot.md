# Page Rules — Consultation Studio (Embedded + Expandable Modal)

- Shared conversation state lifted to `App.tsx` so switching between embedded home workbench, expanded modal, and secondary info pages preserves all answers seamlessly.
- `embedded`: immediately interactive right on `#home`; scrolls internal thread container only (`threadRef.scrollTo`) so the window never jumps on initial load.
- `modal`: `role="dialog" aria-modal="true" aria-labelledby`, Tab/Shift+Tab focus containment, Escape close, body scroll lock, focus restore.
- Progress track uses `role="progressbar"` and compositor-only `transform: scaleX(...)` in calibrated teal `#0F766E`.
- Conversation uses `role="log" aria-live="polite"`, recessed `#EBEEF3` assistant bubbles, `#0B1220` carbon-ink user bubbles (`18.72:1`), `role="status"` typing indicator, and accessible `Edit` buttons.
- Summary displays direction, `tabular-nums` monospace estimate, mandatory amber warning (`AlertTriangle` + `#92400E` on `#FFFBEB`), responsive `<dl>` rows, single teal WhatsApp handoff (`#0F766E`, `5.47:1`), collapsible preview, restart button, and local-only notice.
- Composer binds explicit `sr-only <label htmlFor>`, `role="alert"` inline validation with icon (`#BE123C`), `Skip` button for optional steps, and `h-11` `Next` action.
