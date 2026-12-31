# Todo list, Accordion and Tabs (26 Dec)

**Time box:** 3h, timed and recorded. Build each from an empty file, no AI, no UI library. Tailwind is fine.

---

## 1. Todo list (60 min)

**Situation:** you're building the "My tasks" panel of a team planner. People add tasks, tick them off, and filter to see what's left. Build it in `todo-accordion-tabs/todo/page.tsx` with `mockTodos`.

### Design

White card, 480px wide, centred on a light grey page. Input row on top, filter tabs under it, list below, counter at the bottom.

```text
+--------------------------------------------------+
| My tasks                                         |
|                                                  |
| [ Add a task...               ] [ Add ]          |
|                                                  |
| [ All ]   Active   Done                          |
|--------------------------------------------------|
| [ ] Buy milk                          Delete     |
|--------------------------------------------------|
| [x] Read the Tabs ARIA pattern before the build  |
|                                       Delete     |
|--------------------------------------------------|
| [ ]                                   Delete     |
|--------------------------------------------------|
| [ ] Write a very long task title that keeps      |
|     going well past the width of the card so     |
|     you can check wrapping and the delete        |
|     button placement                  Delete     |
|--------------------------------------------------|
| 3 left                                           |
+--------------------------------------------------+
```

The `[ ]` row with no label is `t3` (empty text). Its row keeps its normal height. The "Done" filter shows only the ticked row, and the counter still says "3 left".

| Element | Look | Tailwind hint |
|---|---|---|
| Page background | Slate-100, card centred | `min-h-screen bg-slate-100 flex justify-center p-4` |
| Card | White, 1px border, rounded, soft shadow, 24px padding | `w-full max-w-[480px] bg-white border border-slate-200 rounded-xl shadow-sm p-6` |
| Heading | 20px semibold, near black | `text-xl font-semibold text-slate-900` |
| Input | 40px high, rounded-md, 12px side padding | `h-10 flex-1 rounded-md border border-slate-300 px-3 text-sm` |
| Input focus | Indigo ring and border | `focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500` |
| Add button | Indigo, white text, 40px high, 16px side padding | `h-10 px-4 rounded-md bg-indigo-600 text-sm font-semibold text-white hover:bg-indigo-700` |
| Add focus | Indigo ring | `focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500` |
| Input row | 8px gap between input and button | `flex gap-2` |
| Filter tab | 14px, slate text, 6px vertical padding | `px-3 py-1.5 rounded-md text-sm text-slate-600 hover:bg-slate-100` |
| Filter tab selected | Light indigo fill, indigo text, medium weight | `bg-indigo-50 text-indigo-700 font-medium` |
| Filter tab focus | Indigo ring | `focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500` |
| Row | 12px vertical padding, grey divider under each row | `flex items-center gap-3 py-3 border-b border-slate-200` |
| Row hover | Very light grey fill | `hover:bg-slate-50` |
| Checkbox | 16px, indigo tick | `h-4 w-4 accent-indigo-600` |
| Task text | 14px, wraps on long text, no clipping | `text-sm text-slate-800 break-words` |
| Done text (completed) | Grey, struck through | `line-through text-slate-400` |
| Delete button | Small grey text, turns red on hover, stays on the right edge at every width | `text-xs text-slate-500 hover:text-red-600 rounded px-2 py-1` |
| Delete focus | Indigo ring | `focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500` |
| Counter | 12px grey, bottom of card | `text-xs text-slate-500` |

No disabled state: the Add button always looks enabled, because an empty input is handled by the add action, not by a grey button.

- Type a task, press Enter or click Add. Empty or whitespace-only input adds nothing and shows no error.
- Tick a task to mark it done. Clicking a done task's checkbox again un-ticks it.
- Delete removes one task. Nothing else changes.
- Filter buttons: All, Active, Done. The list shows only the chosen filter.
- A counter shows "N left" for the active tasks, and it updates on every change.
- Use `useReducer` for the list. Never mutate state; return new arrays.
- Derive the filtered list and the counter during render. Do not store them in state.
- Keys must be stable ids, not array index.

**Done when:** adding, ticking, un-ticking, deleting and filtering all work by keyboard, the counter matches the list after every action, and `mockTodos` item `t3` (empty text) can't be created by typing and renders safely if loaded.

---

## 2. Accordion and Tabs, one build each (60 min each)

**Situation:** the same help-centre page needs two widgets. A FAQ accordion for questions, and a settings tabs panel for account pages. Build them in `todo-accordion-tabs/accordion/page.tsx` and `todo-accordion-tabs/tabs/page.tsx`.

### Design (Accordion)

Full-width card, max 560px, white with 1px border and rounded corners. Rows are separated by thin grey lines.

```text
+----------------------------------------------------+
| What is a sprint?                             ^    |
|----------------------------------------------------|
|   A fixed time box, usually two weeks.             |
|----------------------------------------------------|
| Empty section                                 v    |
|----------------------------------------------------|
| Long answer                                   v    |
|----------------------------------------------------|
| Disabled by admin  (greyed out)               v    |
+----------------------------------------------------+
```

Open state: "What is a sprint?" is open, its chevron points up, and its panel text is shown. The other three are closed. "Empty section" opens to an empty panel with no text and no extra padding. "Disabled by admin" is greyed out and can't be opened.

| Element | Look | Tailwind hint |
|---|---|---|
| Card | White, 1px border, rounded-xl, soft shadow | `w-full max-w-[560px] bg-white border border-slate-200 rounded-xl shadow-sm overflow-hidden` |
| Item divider | 1px slate-200 line between items | `divide-y divide-slate-200` |
| Header button | Full width, 48px high, 14px semibold, left-aligned text | `flex w-full items-center justify-between py-3 px-4 text-left text-sm font-semibold text-slate-900` |
| Header hover | Very light grey fill | `hover:bg-slate-50` |
| Header focus | Indigo ring inside the card | `focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-indigo-500` |
| Chevron | 16px slate-500 icon, rotates when open | `h-4 w-4 text-slate-500 transition-transform` open: `rotate-180` |
| Panel text | 14px slate, 16px side padding, 12px bottom | `px-4 pb-3 text-sm text-slate-600` |
| Empty panel | No padding, no text, no grey box | (nothing extra) |
| Disabled header | Greyed text and chevron, pointer shows not-allowed | `text-slate-400 cursor-not-allowed` |

No separate state for "one open" or "several open": both modes look the same, only the number of open panels changes.

### Design (Tabs)

Same card width as the Accordion. A tab strip on top with a grey line under it, and one panel below.

```text
+----------------------------------------------------+
|  Overview    Members    Billing    Settings        |
|  ========                                          |
|----------------------------------------------------|
|  Project summary goes here.                        |
+----------------------------------------------------+

Billing is disabled: greyed out, can't be clicked.
```

Active tab "Overview" has the indigo underline. Only one panel is visible at a time.

| Element | Look | Tailwind hint |
|---|---|---|
| Card | Same as Accordion card | `w-full max-w-[560px] bg-white border border-slate-200 rounded-xl shadow-sm overflow-hidden` |
| Tab strip | Grey line under the whole strip, 24px between tabs | `flex gap-6 border-b border-slate-200 px-4` |
| Tab | 14px medium, slate-500 text, 12px vertical padding | `py-3 text-sm font-medium text-slate-500 hover:text-slate-800` |
| Tab active | Indigo text, 2px indigo underline | `text-indigo-700 border-b-2 border-indigo-600` |
| Tab focus | Indigo ring | `focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 rounded-sm` |
| Tab disabled | Pale grey text, not clickable | `text-slate-300 cursor-not-allowed` |
| Panel | 14px slate, 16px padding | `p-4 text-sm text-slate-700` |

**Accordion** with `mockFaqSections`:

- Clicking a header opens or closes its panel.
- Prop `allowMultiple`: false = only one open at a time; true = several open.
- Prop `defaultOpen` for uncontrolled use. Also support controlled use with `openItems` and `onChange`.
- Items with `disabled: true` cannot be opened.
- Each header is a real `<button>` with `aria-expanded` and `aria-controls`. The panel has `role="region"` and `aria-labelledby`.
- An empty `body` still shows the header, opens to an empty panel, and has no text left behind.

**Tabs** with `mockTabs`:

- Clicking a tab shows its panel and hides the rest.
- Props: `defaultIndex` (uncontrolled) or `activeIndex` plus `onChange` (controlled).
- Disabled tabs can't be clicked and are skipped by the arrow keys.
- Arrow Left and Right move between tabs and wrap at the ends. Home and End jump to first and last enabled tab.
- Only the active tab is in the tab order (roving `tabIndex`). The strip is `role="tablist"`, each tab is `role="tab"` with `aria-selected` and `aria-controls`, each panel is `role="tabpanel"` with `aria-labelledby`.
- Panels are lazy: a panel that isn't shown doesn't mount.

**Done when:** both accordion modes work, both tabs modes work, `aria-expanded` and `aria-selected` flip correctly on every click, and a user can operate both widgets with the keyboard alone without a mouse.

---

## Notes to read first

- Todo: "Todo List" page in Notion (MC Questions), then "Shopping Cart / Add to Cart" for derived totals.
- Accordion: "Accordion" page in Notion (MC Questions), section "Accessibility".
- Tabs: "Tabs" page in Notion (MC Questions), section "Concepts (read first)".
- Promise.all (for the warm-up): "JavaScript - Concepts" in Notion, section "5. Async", then "Promise.all as a timeline".
