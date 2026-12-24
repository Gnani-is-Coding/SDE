export interface Todo {
  id: string;
  text: string;
  done: boolean;
}

export type TodoAction =
  | { type: "add"; id: string; text: string }
  | { type: "toggle"; id: string }
  | { type: "edit"; id: string; text: string }
  | { type: "delete"; id: string }
  | { type: "clearDone" };

export function todoReducer(state: readonly Todo[], action: TodoAction): Todo[] {
  switch (action.type) {
    case "add": {
      const text = action.text.trim()
      return text ? [...state, { id: action.id, text, done: false }] : [...state]
    }
    case "toggle":
      return state.map(item => item.id === action.id ? { ...item, done: !item.done } : item)
    case "edit": {
      const text = action.text.trim()
      return state.map(item => text && item.id === action.id ? { ...item, text } : item)
    }
    case "delete":
      return state.filter(item => item.id !== action.id)
    case "clearDone":
      return state.filter(item => !item.done)
    default:
      return [...state]
  }
}

