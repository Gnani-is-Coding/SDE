export const users = [
  { id: 1, name: "Asha", age: 24, city: "Pune", active: true },
  { id: 2, name: "Ravi", age: 31, city: "Delhi", active: false },
  { id: 3, name: "Meena", age: 28, city: "Pune", active: true },
  { id: 4, name: "Kiran", age: 35, city: "Hyderabad", active: true },
];

export type User = (typeof users)[number];

// Rewrite each function body without a for loop: use map, filter or reduce.

export function names(list: User[]): string[] {
  const result: string[] = [];
  for (let i = 0; i < list.length; i++) result.push(list[i].name);
  return result;
}

export function activeOlderThan25(list: User[]): User[] {
  const result: User[] = [];
  for (const u of list) if (u.active && u.age > 25) result.push(u);
  return result;
}

export function totalAge(list: User[]): number {
  let total = 0;
  for (const u of list) total += u.age;
  return total;
}

export function groupByCity(list: User[]): Record<string, User[]> {
  const result: Record<string, User[]> = {};
  for (const u of list) {
    if (!result[u.city]) result[u.city] = [];
    result[u.city].push(u);
  }
  return result;
}

export function byId(list: User[]): Record<number, User> {
  const result: Record<number, User> = {};
  for (const u of list) result[u.id] = u;
  return result;
}

export function activeNamesInPune(list: User[]): string[] {
  throw new Error("Bonus: one chained expression");
}
