# Forms and layout (24 Dec)

**Time box:** 2h · Build each from an empty file, no AI, no form or UI library. Tailwind is fine; keep styling minimal.

---

## 1. Sign-up form with validation (70 min)

**Situation:** you're building the "Create your account" page of an online course platform. Marketing complains that people submit broken emails and weak passwords, and support complains that screen-reader users can't tell what went wrong. Build the form in `signup/page.tsx`.

### Design

Centered white card, 420px wide, on a light grey page. Success banner sits above the fields.

```text
+----------------------------------------------+
| Create your account                          |
| Start learning in a few minutes.             |
|                                              |
| [ok] Account created for priya@example.com   |
|                                              |
| Full name                                    |
| [ A                                        ] |
| Enter your full name                         |
|                                              |
| Email                                        |
| [ priya@example.com                        ] |
|                                              |
| Password                                     |
| [ ********                                 ] |
|                                              |
| Confirm password                             |
| [ ********                                 ] |
|                                              |
| Course                                       |
| [ React from scratch                      v] |
|                                              |
| [x] I accept the terms                       |
|                                              |
| [              Create account              ] |
+----------------------------------------------+
```

The banner appears only after a successful submit. "Full name" shows the error state, the other fields are normal.

| Element | Look | Tailwind hint |
|---|---|---|
| Page background | Slate-100, content centred | `min-h-screen bg-slate-100 flex items-center justify-center p-4` |
| Card | White, 1px border, rounded, soft shadow, 24px padding | `w-full max-w-[420px] bg-white border border-slate-200 rounded-xl shadow-sm p-6` |
| Heading | 24px bold, near black | `text-2xl font-bold text-slate-900` |
| Subtitle | 14px grey | `text-sm text-slate-500` |
| Field stack | 16px gap between fields | `flex flex-col gap-4` |
| Label | 14px medium, 6px above input | `text-sm font-medium text-slate-700 mb-1.5` |
| Input and select | 40px high, rounded-md, 12px side padding | `h-10 w-full rounded-md border border-slate-300 px-3 text-sm` |
| Focus ring | Indigo ring on input and select | `focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500` |
| Error text | 12px red, 4px below input | `mt-1 text-xs text-red-600` |
| Error input border | Red border and red ring | `border-red-500 focus:ring-red-500` |
| Success banner | Green box, green text | `rounded-md border border-green-200 bg-green-50 p-3 text-sm text-green-800` |
| Checkbox row | Flex row, 8px gap, indigo tick | `flex items-center gap-2 text-sm text-slate-700 accent-indigo-600` |
| Submit button | Full width, 44px high, indigo, white text | `w-full h-11 rounded-md bg-indigo-600 text-sm font-semibold text-white hover:bg-indigo-700` |

**Fields** (all required):

| Field | Rule | Error text |
|---|---|---|
| Full name | at least 2 characters after trimming | "Enter your full name" |
| Email | looks like `something@something.something` | "Enter a valid email" |
| Password | at least 8 characters, at least one number | "At least 8 characters and one number" |
| Confirm password | same as password | "Passwords don't match" |
| Course | one of `mockCourseOptions` in a `<select>`, not the empty "Choose a course" option | "Pick a course" |
| Terms | checkbox must be ticked | "You must accept the terms" |

**Behaviour:**

- An empty field the user hasn't touched shows no error. A field shows its error after the user leaves it (blur), and every field shows its error after Submit is pressed.
- Errors update as the user types once that field is showing an error (fixing it makes the error disappear immediately).
- Changing the password re-checks Confirm password if it was already touched.
- On Submit with errors: nothing is sent, and keyboard focus moves to the first invalid field.
- On Submit with no errors: show "Account created for <email>" above the form, and reset the form to empty.
- The Submit button is never disabled (disabled buttons hide why you can't submit).
- Use `noValidate` on the form so the browser's own popups don't take over.

**Accessibility (keyboard only, no mouse):**

- Every input has a visible `<label>` linked with `htmlFor`.
- Tab moves through every field in order; Enter in any text field submits.
- An invalid field has `aria-invalid="true"` and `aria-describedby` pointing at its error text.

**Test data:** `mockData.ts` has `mockCourseOptions` for the select, plus `validSignup` and `invalidSignups` you can type in by hand to check each rule.

**Done when:** every row in `invalidSignups` shows exactly the expected error, `validSignup` shows the success message, and you can fill and submit the whole form with only the keyboard.

---

## 2. Responsive course card grid (50 min)

**Situation:** below the form, marketing wants a "Popular courses" section. Build it in `course-grid/page.tsx` using `mockCourses`.

### Design

Desktop (three cards in a row). The card with a grey box has no thumbnail.

```text
Popular courses
+----------------------------+   +----------------------------+   +----------------------------+
|                            |   |                            |   |░░░░░░░░░░░░░░░░░░░░░░░░░░░░|
|[ image 600x340 ]           |   |[ image 600x340 ]           |   |░░░░░░░░░░░░░F░░░░░░░░░░░░░░|
|                            |   |                            |   |░░░░░░░░░░░░░░░░░░░░░░░░░░░░|
|                            |   |                            |   |                            |
|React from scratch          |   |DSA for interviews          |   |Frontend system design      |
|[Beginner]           6 weeks|   |[Intermediate]      10 weeks|   |[Advanced]           4 weeks|
|Components, props, state.   |   |Arrays, hashing, two        |   |Design a news feed,         |
|                            |   |pointers, sliding window,   |   |autocomplete and an image   |
|                            |   |trees, graphs and dynamic   |   |carousel the way senior     |
|                            |   |programming, with 150 ...   |   |engineers do.               |
|                            |   |                            |   |                            |
|₹4,999                      |   |₹7,999                      |   |Free                        |
|                            |   |                            |   |                            |
|[          Enroll          ]|   |[          Enroll          ]|   |[          Enroll          ]|
+----------------------------+   +----------------------------+   +----------------------------+
```

Phone (360px). One column, every card full width.

```text
Popular courses
+----------------------------+
|[ image 600x340 ]           |
|React from scratch          |
|[Beginner]           6 weeks|
|Components, props, state.   |
|₹4,999                      |
|[          Enroll          ]|
+----------------------------+

+----------------------------+
|DSA for interviews  ...     |
+----------------------------+
```

| Element | Look | Tailwind hint |
|---|---|---|
| Page background | Slate-50 | `bg-slate-50` |
| Section container | Max 1100px, centred, 24px padding | `mx-auto max-w-[1100px] p-6` |
| Section heading | 20px semibold, near black, 16px below | `text-xl font-semibold text-slate-900 mb-4` |
| Grid | Columns worked out from the space, min 280px, 24px gap | `gap-6`; the column rule is the task, work it out |
| Card | White, 1px border, rounded, soft shadow | `bg-white border border-slate-200 rounded-xl shadow-sm overflow-hidden` |
| Card body | 16px padding | `p-4` |
| Image | Full width, 600:340 ratio (about 16:9) | `aspect-[600/340] w-full object-cover` |
| Grey letter box | Same ratio, slate-200 fill, 48px letter | `aspect-[600/340] w-full bg-slate-200 flex items-center justify-center text-5xl font-semibold text-slate-500` |
| Title | 16px semibold | `text-base font-semibold text-slate-900` |
| Level badge | Pill, 12px. Beginner green, Intermediate blue, Advanced purple | Beginner `bg-green-100 text-green-800`, Intermediate `bg-blue-100 text-blue-800`, Advanced `bg-purple-100 text-purple-800`; all `rounded-full px-2 py-0.5 text-xs font-medium` |
| Duration | 12px grey, right side of meta row | `text-xs text-slate-500` |
| Description | 14px slate | `text-sm text-slate-600` |
| Price | 16px semibold. "Free" in green | `text-base font-semibold text-slate-900` / `text-green-700` |
| Enroll button | Full width, 40px, indigo, white text | `h-10 w-full rounded-md bg-indigo-600 text-sm font-semibold text-white hover:bg-indigo-700` |
| Focus ring | Indigo ring on Enroll | `focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500` |

**Layout:**

- Phone (~360px wide): 1 column. Tablet (~700px): 2 columns. Desktop (1100px and wider): 3 columns, never more.
- **No media queries** (no `sm:`/`md:`/`lg:` grid-column classes either). The grid must work out the number of columns from the space available. Each card is at least 280px wide.
- Gap between cards stays the same at every width.

**Each card** (flexbox inside the card):

- Image on top (`thumbnail`; if it's `undefined`, show a grey box of the same height with the course's first letter).
- Title, then a meta row: level badge on the left, duration on the right (`"6 weeks"`).
- Short description. Some are one line, some are four.
- An "Enroll" button pinned to the bottom of the card, so buttons line up across a row even when descriptions differ in length.
- Price: `"Free"` when `price` is 0, otherwise `₹4,999` (Indian number format).

**Done when:** resizing the browser from 360px to 1400px goes 1 → 2 → 3 columns and never 4; every Enroll button in a row sits on the same line; the two courses with no thumbnail show the letter box.

---

## Notes to read first

- Form: "Contact Form" page in Notion, section "Concepts (read first)".
- Grid: "HTML & CSS — Notes" in Notion, section "Responsive grid without media queries: auto-fit + minmax".
