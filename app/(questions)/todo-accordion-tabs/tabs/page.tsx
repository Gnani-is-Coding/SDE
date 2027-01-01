'use client'

import { useState } from 'react'
import { mockTabs } from '../mockData'

type IProps = {
  data: typeof mockTabs,
  defaultIndex?: number,
  activeIndex?: number,
  onChange?: (index: number) => void
}

const Tabs = ({ data, defaultIndex = 0, activeIndex, onChange }: IProps) => {
  const [activeTabIndex, setActiveTabIndex] = useState<number>(defaultIndex)

  const handleOnClick = (i: number) => {
    setActiveTabIndex(i)
    onChange?.(i)
  }

  const indexNavigator = (direction: 'left' | 'right', nxtIndex: number): number => {
    // breaking condition
    // start ===  curIndex, means have complted one cycle.
    // if (nxtIndex == activeIndex) return defaultIndex
    if (direction === 'left') {
      const _nxtIndex = nxtIndex < 0 ? data.length - 1 : nxtIndex
      const isDisabled = document.getElementById(data[_nxtIndex].id)?.ariaDisabled
      if (isDisabled === 'true') {
        return indexNavigator('left', _nxtIndex - 1)
      }
      return _nxtIndex
    }
    else {
      const _nxtIndex = (nxtIndex) % data.length
      const isDisabled = document.getElementById(data[_nxtIndex].id)?.ariaDisabled
      if (isDisabled === 'true') {
        return indexNavigator('right', _nxtIndex + 1)
      }
      return _nxtIndex
    }

  }

  const handleKeyboardNav = (e) => {
    if (e.key === "ArrowLeft") {
      e.preventDefault()
      const nxtItem = indexNavigator('left', (activeIndex ?? activeTabIndex) - 1)
      document.getElementById(data[nxtItem].id)?.focus()
      setActiveTabIndex(nxtItem)
      onChange?.(nxtItem)

    } else if (e.key === "ArrowRight") {
      e.preventDefault()
      const nxtItem = indexNavigator('right', (activeIndex ?? activeTabIndex) + 1)
      document.getElementById(data[nxtItem].id)?.focus()
      setActiveTabIndex(nxtItem)
      onChange?.(nxtItem)

    } else if (e.key === "Home") {
      e.preventDefault()
      document.getElementById(data[0].id)?.focus()
      setActiveTabIndex(0)
      onChange?.(0)


    } else if (e.key === "End") {
      e.preventDefault()
      document.getElementById(data[data.length - 1].id)?.focus()
      setActiveTabIndex(data.length - 1)
      onChange?.(data.length - 1)
    }

  }

  const activeTab = data[activeIndex ?? activeTabIndex]
  console.log(activeTabIndex, "gnani")
  return (
    <div className="w-full max-w-[560px] h-fit bg-white border border-slate-200 rounded-xl shadow-sm overflow-hidden">
      <div className="flex gap-6 border-b border-slate-200 px-4" role='tablist'>
        {data.map((tab, i) => {
          const active = tab.id === activeTab.id
          const disabled = 'disabled' in tab && tab.disabled

          return (
            <button
              key={tab.id}
              id={tab.id}
              type="button"
              className={`py-3 text-sm font-medium rounded-sm -mb-px border-b-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 ${disabled
                ? 'border-transparent text-slate-300 cursor-not-allowed'
                : active
                  ? 'border-indigo-600 text-indigo-700'
                  : 'border-transparent text-slate-500 hover:text-slate-800'
                }`}
              onClick={() => handleOnClick(i)}
              disabled={disabled}
              onKeyDown={handleKeyboardNav}
              aria-disabled={disabled}
              tabIndex={active ? 0 : -1}
              role="tab"
              aria-selected={active}
              aria-controls={`panel-${tab.id}`}
            >
              {tab.label}
            </button>
          )
        })}
      </div>

      <div className="p-4 text-sm text-slate-700" role="tabpanel" id={`panel-${activeTab.id}`} aria-labelledby={activeTab.id}>{activeTab.content}</div>
    </div>
  )
}

export default function TabsPage() {

  function handleTabChange() {
    console.log("Control went to the parent.")
  }

  return (
    <main className="min-h-screen bg-slate-100 flex justify-center p-4">
      <Tabs data={mockTabs} defaultIndex={0} onChange={handleTabChange} />
    </main>
  )
}
