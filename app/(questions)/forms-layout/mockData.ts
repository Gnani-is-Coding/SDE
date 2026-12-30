export const mockCourseOptions = [
  { value: "", label: "Choose a course" },
  { value: "react", label: "React from scratch" },
  { value: "dsa", label: "DSA for interviews" },
  { value: "system-design", label: "Frontend system design" },
] as const;

export const validSignup = {
  fullName: "Priya Sharma",
  email: "priya@example.com",
  password: "secret123",
  confirmPassword: "secret123",
  course: "react",
  acceptTerms: true,
} as const;

export const invalidSignups = [
  { field: "fullName", value: " A ", expectedError: "Enter your full name" },
  { field: "fullName", value: "   ", expectedError: "Enter your full name" },
  { field: "email", value: "priya@", expectedError: "Enter a valid email" },
  { field: "email", value: "priya.example.com", expectedError: "Enter a valid email" },
  { field: "email", value: "priya@example", expectedError: "Enter a valid email" },
  { field: "password", value: "short1", expectedError: "At least 8 characters and one number" },
  { field: "password", value: "longpassword", expectedError: "At least 8 characters and one number" },
  { field: "confirmPassword", value: "secret124", expectedError: "Passwords don't match" },
  { field: "course", value: "", expectedError: "Pick a course" },
  { field: "acceptTerms", value: false, expectedError: "You must accept the terms" },
] as const;

export const mockCourses = [
  {
    id: "c1",
    title: "React from scratch",
    level: "Beginner",
    durationWeeks: 6,
    price: 4999,
    thumbnail: "https://picsum.photos/seed/react/600/340",
    description: "Components, props and state.",
  },
  {
    id: "c2",
    title: "DSA for interviews",
    level: "Intermediate",
    durationWeeks: 10,
    price: 7999,
    thumbnail: "https://picsum.photos/seed/dsa/600/340",
    description:
      "Arrays, hashing, two pointers, sliding window, trees, graphs and dynamic programming, with 150 curated problems, weekly mock interviews and a final assessment that mirrors real product-company rounds.",
  },
  {
    id: "c3",
    title: "Frontend system design",
    level: "Advanced",
    durationWeeks: 4,
    price: 0,
    thumbnail: undefined,
    description: "Design a news feed, autocomplete and an image carousel the way senior engineers do.",
  },
  {
    id: "c4",
    title: "TypeScript in practice",
    level: "Intermediate",
    durationWeeks: 3,
    price: 2499,
    thumbnail: "https://picsum.photos/seed/ts/600/340",
    description: "Generics, narrowing and utility types.",
  },
  {
    id: "c5",
    title: "CSS layouts that don't break",
    level: "Beginner",
    durationWeeks: 2,
    price: 0,
    thumbnail: "https://picsum.photos/seed/css/600/340",
    description:
      "Flexbox and grid from the ground up, then real layouts: dashboards, card grids, sticky headers and the holy-grail page, all tested from phone to wide desktop.",
  },
  {
    id: "c6",
    title: "Web performance",
    level: "Advanced",
    durationWeeks: 5,
    price: 12999,
    thumbnail: undefined,
    description: "Core Web Vitals, bundle size and rendering.",
  },
  {
    id: "c7",
    title: "Testing React apps",
    level: "Intermediate",
    durationWeeks: 4,
    price: 3999,
    thumbnail: "https://picsum.photos/seed/testing/600/340",
    description: "Vitest, Testing Library and Playwright, from the first test to CI.",
  },
] as const;
