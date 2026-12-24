'use client'
import React, { useEffect, useReducer, useRef, useState } from 'react'
import { Todo, todoReducer } from './todoReducer'
import { mockTodos } from '../user-card/mockData'

function page() {
    const [state, dispatch] = useReducer(todoReducer, [...mockTodos])
    const [inputVal, setInputVal] = useState<string>('')
    const inputRef = useRef<HTMLInputElement | null>(null)

    function onToggle(id: string) {
        dispatch({ type: "toggle", id })
    }

    function onEdit(id: string, currentText: string) {
        const text = window.prompt("Edit todo", currentText)
        if (text !== null) dispatch({ type: "edit", id, text })
    }

    function onDelete(id: string) {
        dispatch({ type: "delete", id })
    }
    function onAdd() {
        console.log("inside add", inputVal)
        dispatch({ type: "add", id: crypto.randomUUID(), text: inputVal })
        setInputVal('')
    }

    function onClearDone() {
        dispatch({ type: "clearDone" })
    }

    // useEffect(() => {
    //     if (!inputRef.current) return
    //     const onKeydown = (e) => {
    //         if (e.key === "Enter") {
    //             e.preventDefault()
    //             onAdd()
    //         }
    //     }
    //     inputRef.current.addEventListener("keydown", onKeydown)

    //     return () =>
    //         inputRef.current?.removeEventListener("keydown", onKeydown)
    // }, [state])

    console.log(state)

    return (
        <div className='bg-amber-100 h-screen w-screen flex flex-row justify-center'>
            <div className='flex flex-col justify-start items-center pt-10 h-screen w-screen bg-white gap-5'>
                <h1 className='text-lg font-bold px-[auto]'>Todo-list</h1>
                <div className='flex flex-row gap-4 items-center'>
                    <input type='input' className='border rounded-lg px-5' onChange={e => setInputVal(e.target.value)} value={inputVal}
                        onKeyDown={(e) => { if (e.key == "Enter") onAdd() }}
                    />
                    <button className="rounded-lg bg-emerald-600 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-emerald-700 focus:ring-2 focus:ring-emerald-400"
                        onClick={onAdd}
                    >
                        Add Item
                    </button>
                    <button className="rounded-lg bg-purple-600 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-emerald-700 focus:ring-2 focus:ring-emerald-400"
                        onClick={onClearDone}
                    >
                        Clear Done
                    </button>
                </div>


                {/* <li className='flex flex-row gap-2'><input type="checkbox" id="1" /> <label htmlFor='1'>Gnani</label></li>
                <li className='flex flex-row gap-2'><input type="checkbox" id="1" /> <label htmlFor='1'>Gnani</label></li>
                <li className='flex flex-row gap-2'><input type="checkbox" id="1" /> <label htmlFor='1'>Gnani</label></li> */}

                {state.length > 0 && <p> {state.reduce((acc, cur) => { if (!cur.done) acc += 1; return acc }, 0)} Left to be finished </p>}
                <ul className='pt-10 flex flex-col gap-3'>
                    {state.map((item: Todo) => <li key={item.id} className='flex flex-row gap-2 items-center'>
                        <input type="checkbox" id={item.id} checked={item.done} onChange={(e) => onToggle(e.target.id)} />
                        <label htmlFor={item.id}>{item.text}</label>
                        <div className='flex flex-row gap-5'>
                            <button className='rounded-lg bg-purple-400 px-4 py-2' onClick={() => onEdit(item.id, item.text)}>Edit</button>
                            <button className='rounded-lg bg-purple-400 px-4 py-2' onClick={() => onDelete(item.id)}>Delete</button>
                        </div>
                    </li>)}
                </ul>

            </div>
        </div >
    )
}

export default page
