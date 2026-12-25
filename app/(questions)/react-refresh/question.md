# React refresh (20 Dec)

**Time box:** 3.5h · Build each from an empty file, no AI. Review with AI after.

Build all four on one page, `app/(questions)/react-refresh/page.tsx`, or one component each in `components/`.

---

## 1. Typed props (20 min)

A `UserCard` that shows name, role and an optional avatar.

**Situation:** you're building the "Team members" screen of an admin dashboard. Each person is a card, and clicking a card selects them. The data is ready in `mockData.ts` as `mockUsers`.

- The card shows the photo if there is one, otherwise a circle with the initials ("Priya Sharma" becomes "PS", "Ravi" becomes "R"), then the name and the role as a small label.
- In `page.tsx`, render `mockUsers` with `.map`, and show "Selected: u2" above the list after a click (one piece of state).

- Props as a named `interface`, no `React.FC`.
- `role` is a union: `"admin" | "member" | "guest"`. A wrong role is a type error.
- `avatarUrl` is optional. Without it, show the initials.
- An `onSelect(id)` callback prop. Clicking the card calls it.

**Done when:** `bunx tsc --noEmit` passes, and passing `role="owner"` fails to compile.

## 2. Todo list with useReducer (60 min)

- Write `todoReducer.ts` first. Tests: `bunx vitest run "app/(questions)/react-refresh"`
- Then the UI: input + Add button, list with a checkbox, edit, delete, "Clear done".
- Enter adds. Empty input adds nothing.
- Show "3 left" (count of not-done todos), derived from state, not stored.

**Done when:** all reducer tests pass and every action works in the browser.

## 3. Fetch with loading and error (45 min)

Fetch posts from `https://jsonplaceholder.typicode.com/posts?_limit=10`.

**Situation:** you're building the "Latest posts" feed of a blog app. On load the feed fetches posts and shows each post's title (bold) and body. Networks fail, so the user must always see what's happening: loading, the posts, or a friendly error with a Retry button. Build it in `fetch-posts/page.tsx`.

Each post from the API looks like `{ userId: number, id: number, title: string, body: string }`. Write the type yourself.

- Show `Loading...`, then the list, or an error message with a Retry button.
- Model status as one union: `"idle" | "loading" | "success" | "error"`, not three booleans.
- Check `response.ok`. A 404 is an error, even though `fetch` does not throw on it.
- Abort the request on unmount (`AbortController` in the effect cleanup). An aborted request must not show an error.

**Done when:** change the URL to `/postsx` and you see the error and Retry works after fixing it. DevTools offline mode shows the error. Fast navigation away logs no "state update on unmounted" warning.

## 4. useDebounce hook (35 min)

`useDebounce<T>(value: T, delay: number): T` returns the value only after it stops changing for `delay` ms.

**Situation:** the posts feed needs a search box. Filtering on every keystroke makes the list flicker while the user types, so the filter should only run once the user stops typing for 400 ms. Put the hook in `components/useDebounce.ts`; filter titles case-insensitively on `fetch-posts/page.tsx`, without fetching again.

- Use it on a search input that filters the posts from part 3.
- Clear the timer in the effect cleanup.

**Done when:** typing fast filters once, after you stop. Changing `delay` while typing does not break it.

---

## Interview questions to answer out loud after

- Why a reducer instead of several `useState` calls here?
- Why must the reducer never mutate state?
- What happens if you forget the cleanup in the fetch effect? In the debounce effect?
- Why does `useDebounce` need the cleanup, while your `debounce()` from yesterday used `clearTimeout` inside the function?
