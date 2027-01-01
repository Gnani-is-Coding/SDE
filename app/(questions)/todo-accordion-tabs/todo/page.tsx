'use client'

import { useReducer, useState } from 'react'
import { mockTodos } from '../mockData'

const FILTERS = ['All', 'Active', 'Done'] as const

const reducer = (state, action) => {
  switch (action.type) {
    case 'DELETE':
      return state.filter(t => t.id !== action.payload.id)
    case 'ADD':
      return [...state, action.payload]
    case 'DONE':
      return state.map(t => t.id === action.payload.id ? { ...t, done: !t.done } : t)
    default:
      return state

  }
}

export default function TodoPage() {
  const [todos, dispatch] = useReducer(reducer, mockTodos)
  const [inputTask, setInputTask] = useState<string>('')
  const [activeTab, setActiveTab] = useState<string>('All')

  const onDelete = (id) => {
    dispatch({ type: 'DELETE', payload: { id } })
  }

  function onTaskDone(id: string) {
    dispatch({ type: 'DONE', payload: { id } })
  }

  function onAdd(e) {
    e.preventDefault()
    if (!inputTask.trim()) return

    dispatch({ type: 'ADD', payload: { id: crypto.randomUUID(), text: inputTask, done: false } })
    setInputTask('')
  }

  function onKeyDown(e) {
    if (e.target.key === "ENTER") {
      onAdd(e)
    }
  }


  console.log(todos)
  console.log({ activeTab })
  const leftCOunt = todos.reduce((acc, cur) => !cur.done ? acc + 1 : acc, 0)
  const filteredTodos = () => {
    switch (activeTab) {
      case 'All':
        return todos
      case 'Active':
        return todos.filter(t => !t.done)
      case 'Done':
        return todos.filter(t => t.done)
      default:
        return todos
    }
  }

  return (
    <main className="min-h-screen bg-slate-100 flex justify-center p-4">
      <section className="w-full max-w-[480px] h-fit bg-white border border-slate-200 rounded-xl shadow-sm p-6 flex flex-col gap-4">
        <h1 className="text-xl font-semibold text-slate-900">My tasks</h1>

        <form className="flex gap-2" onSubmit={onAdd}>
          <label htmlFor="new-task" className="sr-only">New task</label>
          <input
            id="new-task"
            type="text"
            placeholder="Add a task..."
            className="h-10 flex-1 rounded-md border border-slate-300 px-3 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
            // onKeyDown={onKeyDown}
            onChange={(e) => setInputTask(e.target.value)}
            value={inputTask}
          />
          <button
            type="submit"
            className="h-10 px-4 rounded-md bg-indigo-600 text-sm font-semibold text-white hover:bg-indigo-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
          >
            Add
          </button>
        </form>

        <div className="flex gap-1 border-b border-slate-200 pb-3">
          {FILTERS.map((filter) => (
            <button
              key={filter}
              type="button"
              className={`px-3 py-1.5 rounded-md text-sm hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 ${activeTab === filter ? 'bg-indigo-50 text-indigo-700 font-medium' : 'text-slate-600'
                }`}
              onClick={() => setActiveTab(filter)}
            >
              {filter}
            </button>
          ))}
        </div>

        <ul>
          {filteredTodos().map((todo) => (
            <li key={todo.id} className="flex items-center gap-3 py-3 border-b border-slate-200 hover:bg-slate-50">
              <input
                id={`todo-${todo.id}`}
                type="checkbox"
                className="h-4 w-4 shrink-0 accent-indigo-600"
                onChange={() => onTaskDone(todo.id)}
                value={todo.done}
                checked={todo.done}
              />
              <label
                htmlFor={`todo-${todo.id}`}
                className={`flex-1 min-w-0 min-h-5 text-sm break-words ${todo.done ? 'line-through text-slate-400' : 'text-slate-800'
                  }`}
              >
                {todo.text}
              </label>
              <button
                type="button"
                className="shrink-0 text-xs text-slate-500 hover:text-red-600 rounded px-2 py-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
                onClick={() => onDelete(todo.id)}
              >
                Delete
              </button>
            </li>
          ))}
        </ul>

        <p className="text-xs text-slate-500">{leftCOunt} left</p>
      </section>
    </main>
  )
}
