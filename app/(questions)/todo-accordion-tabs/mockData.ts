export const mockTodos = [
  { id: "t1", text: "Buy milk", done: false },
  { id: "t2", text: "Read the Tabs ARIA pattern before the build", done: true },
  { id: "t3", text: "", done: false },
  {
    id: "t4",
    text: "Write a very long task title that keeps going well past the width of the card so you can check wrapping and the delete button placement",
    done: false,
  },
] as const;

export const mockFaqSections = [
  { id: "a1", title: "What is a sprint?", body: "A fixed time box, usually two weeks." },
  { id: "a2", title: "Empty section", body: "" },
  {
    id: "a3",
    title: "Long answer",
    body: "Line one.\nLine two, with a lot more text so the panel grows taller than the others and pushes content below it down the page.",
  },
  { id: "a4", title: "Disabled by admin", body: "You should not see this one open.", disabled: true },
] as const;

export const mockTabs = [
  { id: "overview", label: "Overview", content: "Project summary goes here." },
  { id: "members", label: "Members", content: "Priya, Ravi, Meena." },
  { id: "billing", label: "Billing", content: "Plan: Pro, renews 1 Jan.", disabled: true },
  { id: "settings", label: "Settings", content: "Notifications and privacy." },
] as const;
