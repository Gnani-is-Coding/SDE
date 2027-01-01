'use client'

import { useState } from 'react'
import { mockFaqSections } from '../mockData'

function Chevron({ open }: { open: boolean }) {
  return (
    <svg
      viewBox="0 0 20 20"
      fill="currentColor"
      aria-hidden="true"
      className={`h-4 w-4 shrink-0 text-slate-500 transition-transform ${open ? 'rotate-180' : ''}`}
    >
      <path
        fillRule="evenodd"
        d="M5.23 7.21a.75.75 0 011.06.02L10 11.06l3.71-3.83a.75.75 0 111.08 1.04l-4.25 4.39a.75.75 0 01-1.08 0L5.21 8.27a.75.75 0 01.02-1.06z"
        clipRule="evenodd"
      />
    </svg>
  )
}
interface IProps {
  allowMultiple: boolean,
  defaultOpen?: string[],
  openItems?: string[],
  onChange?: (next: string[]) => void;
  items: typeof mockFaqSections
}

const Accordian = ({ allowMultiple, defaultOpen, openItems, onChange, items }: IProps) => {
  const [active, setActive] = useState<string[]>(defaultOpen ?? [])

  function handleClick(id: string, isOpen: boolean, allowMultiple: boolean) {
    const current = openItems ?? active
    const next = isOpen ? current.filter(s => s !== id) : (allowMultiple ? [...current, id] : [id])

    if (!openItems) setActive(next)
    onChange?.(next)
  }


  return (<div className="w-full max-w-[560px] min-w-[400px] h-fit bg-white border border-slate-200 rounded-xl shadow-sm overflow-hidden divide-y divide-slate-200">
    {items.map((section) => {
      const open = (openItems ?? active).includes(section.id)
      const disabled = 'disabled' in section && section.disabled

      return (
        <div key={section.id} >
          <h3 >
            <button
              type="button"
              className={`flex w-full items-center justify-between py-3 px-4 text-left text-sm font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-indigo-500 ${disabled ? 'text-slate-400 cursor-not-allowed' : 'text-slate-900 hover:bg-slate-50'
                }`}
              onClick={() => handleClick(section.id, open, allowMultiple)}
              disabled={disabled}
              aria-expanded={open}
              id={`btn-${section.id}`}
              aria-controls={`panel-${section.id}`}
            >
              {section.title}
              <Chevron open={open} />
            </button>
          </h3>
          {
            open && <div className={`text-sm text-slate-600 whitespace-pre-line ${section.body ? 'px-4 pb-3' : ''}`}
              role='region' aria-labelledby={`btn-${section.id}`} id={`panel-${section.id}`}>{section.body}</div>
          }
        </div>
      )
    })}
  </div >)
}

export default function AccordionPage() {
  return (
    <main className="min-h-screen bg-slate-100 flex justify-center p-4">
      <Accordian allowMultiple defaultOpen={[mockFaqSections[0].id]} items={mockFaqSections} />
    </main>
  )
}
