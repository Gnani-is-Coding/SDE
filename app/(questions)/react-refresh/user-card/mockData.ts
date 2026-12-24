export const mockUsers = [
  {
    id: "u1",
    name: "Priya Sharma",
    role: "admin",
    avatarUrl: "https://i.pravatar.cc/80?img=47",
  },
  { id: "u2", name: "Arjun Mehta", role: "member", avatarUrl: undefined },
  { id: "u3", name: "Ravi", role: "guest", avatarUrl: undefined },
] as const;

export const mockTodos = [
  { id: "t1", text: "Buy milk", done: false },
  { id: "t2", text: "Go to the gym", done: true },
  { id: "t3", text: "Revise useReducer notes", done: false },
] as const;
