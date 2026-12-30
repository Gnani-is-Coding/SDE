'use client'
import React, { useState } from 'react'
import { mockCourseOptions } from './mockData'

type Course = (typeof mockCourseOptions)[number]['value']

interface Form {
    fullName: string,
    email: string,
    password: string,
    confirmPassword: string,
    course: Course,
    acceptTerms: boolean
}

type Errors = Partial<Record<keyof Form, string>>
type formKeys = keyof Form

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const ALPHA_NUMERIC = /^(?=.*\d)[a-z0-9]+$/i

const rules: Record<formKeys, (form: Form) => string | undefined> = {
    fullName: (form) => (!form.fullName.trim() || !(form.fullName.trim().length >= 2)) ? "Enter your full name" : undefined,
    email: (form) => (!EMAIL_REGEX.test(form.email.trim())) ? "Enter a valid email" : undefined,
    password: (form) => (!(form.password.length >= 8) || !ALPHA_NUMERIC.test(form.password)) ? "At least 8 characters and one number" : undefined,
    confirmPassword: (form) => (!(form.password === form.confirmPassword)) ? "Passwords don't match" : undefined,
    course: (form) => (!form.course.trim()) ? "Pick a course" : undefined,
    acceptTerms: (form) => (!form.acceptTerms) ? "You must accept the terms" : undefined

}

function FormsLayout() {
    const [error, setError] = useState<Errors>({})
    const [isSccuess, setSuccess] = useState<boolean>(false)
    const [formData, setFormData] = useState<Form>({ fullName: "", email: "", password: "", confirmPassword: "", course: "", acceptTerms: false })

    function validate(form: Form, key?: formKeys): Errors {
        const errors: Errors = {}
        const keys = key ? [key] : Object.keys(rules) as formKeys[]
        for (const k of keys) {
            const msg = rules[k](form)
            if (msg) errors[k] = msg
        }

        return errors
    }

    function onChange(e: React.FormEvent<HTMLFormElement>) {
        const target = e.target as HTMLInputElement
        const key = target.id as formKeys
        const next = { ...formData, [key]: target.type === "checkbox" ? target.checked : target.value }

        setFormData(next)
        if (!validate(next, key)[key]) setError((prev) => ({ ...prev, [key]: undefined }))
    }

    function onSubmit(e: React.SubmitEvent<HTMLFormElement>) {
        e.preventDefault()
        const errors = validate(formData)
        setError(errors)
        const firstErrorKey = Object.keys(errors)[0]
        if (firstErrorKey) document.getElementById(firstErrorKey)?.focus()
        else setSuccess(true)
    }

    function handleBlurEvent(e: React.FocusEvent<HTMLFormElement>) {
        const key = e.target.id as formKeys
        if (!(key in rules)) return
        setError((prev) => ({ ...prev, [key]: validate(formData, key)[key] }))
    }

    return (
        <div className='h-screen w-screen'>
            {isSccuess ? <div className='h-screen flex flex-col gap-2 items-center justify-center p-4 bg-slate-100ƒ'>
                <div className='rounded-md border border-green-200 bg-green-50 p-3 text-sm text-green-800'>Account Created for {formData.email} ! </div>
            </div> :
                <div className='h-screen flex flex-col gap-2 items-center justify-center p-4 bg-slate-100'>
                    <h1 className='text-2xl font-bold text-slate-900'>Create your Account</h1>
                    <p className='text-2xl text-slate-500'>Start Learnning in a few minutes</p>
                    <form noValidate className='max-w-100.5 w-full bg-white border border-slate-200 rounded-xl shadow-sm p-6 flex flex-col gap-2' onChange={onChange} onSubmit={onSubmit} onBlur={handleBlurEvent}>
                        <div className='flex flex-col gap-2'>
                            <label htmlFor="fullName" className='text-sm font-medium text-slate-700'>
                                Full Name
                            </label>
                            <input type="text" id="fullName" aria-required="true" aria-invalid={!!error.fullName} aria-describedby={error.fullName ? "fullName error" : undefined} className={`h-10 w-full rounded-md border border-slate-300 px-3 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 ${error.fullName && 'border-red-500 focus:ring-red-500'}`} placeholder='Enter your full name' />
                            {error.fullName && <p className='mt-1 text-xs text-red-600'> {error.fullName} </p>}
                        </div>

                        <div className='flex flex-col gap-2'>
                            <label htmlFor="email" className='text-sm font-medium text-slate-700 '>
                                Email
                            </label>
                            <input type="text" id="email" aria-required="true" aria-invalid={!!error.email} aria-describedby={error.email ? "email error" : undefined} className={`h-10 w-full rounded-md border border-slate-300 px-3 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 ${error.email && 'border-red-500 focus:ring-red-500'}`} placeholder='Enter your Email' />
                            {error.email && <p className='mt-1 text-xs text-red-600'>{error.email} </p>}
                        </div>

                        <div className='flex flex-col gap-2'>
                            <label htmlFor="password" className='text-sm font-medium text-slate-700 '>
                                Password
                            </label>
                            <input type="password" id="password" aria-required="true" aria-invalid={!!error.password} aria-describedby={error.password ? "password error" : undefined} className={`h-10 w-full rounded-md border border-slate-300 px-3 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 ${error.password && 'border-red-500 focus:ring-red-500'}`} placeholder='Password' />
                            {error.password && <p className='mt-1 text-xs text-red-600'>{error.password}</p>}
                        </div>

                        <div className='flex flex-col gap-2'>
                            <label htmlFor="confirmPassword" className='text-sm font-medium text-slate-700 '>
                                Confirm password
                            </label>
                            <input type="password" id="confirmPassword" aria-required="true" aria-invalid={!!error.confirmPassword} aria-describedby={error.confirmPassword ? "confirmPassword error" : undefined} className={`h-10 w-full rounded-md border border-slate-300 px-3 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 ${error.confirmPassword && 'border-red-500 focus:ring-red-500'}`} placeholder='Confirm your password' />
                            {error.confirmPassword && <p className='mt-1 text-xs text-red-600'>{error.confirmPassword} </p>}
                        </div>

                        <div className='flex flex-col gap-2'>
                            <label htmlFor="course" className='text-sm font-medium text-slate-700 '>
                                Course
                            </label>
                            <select id="course" className={`h-10 w-full rounded-md border border-slate-300 px-3 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 ${error.course && 'border-red-500 focus:ring-red-500'}`}>
                                {mockCourseOptions.map(item => <option key={item.label} value={item.value}>{item.label}</option>)}
                            </select>
                            {error.course && <p className='mt-1 text-xs text-red-600'>{error.course} </p>}
                        </div>

                        <div className='flex flex-col gap-2'>
                            <div className='flex gap-2 items-center '>
                                <input type="checkbox" id="acceptTerms" aria-required="true" aria-invalid={!!error.acceptTerms} aria-describedby={error.acceptTerms ? "acceptTerms error" : undefined} className="flex items-center gap-2 text-sm text-slate-700 accent-indigo-600" placeholder='Enter your full name' />
                                <label htmlFor="acceptTerms" className='text-sm font-medium text-slate-700'>
                                    I accept the terms
                                </label>
                            </div>
                            {error.acceptTerms && <p className='mt-1 text-xs text-red-600'>{error.acceptTerms} </p>}
                        </div>

                        <button type="submit" className='w-full h-11 rounded-md bg-indigo-600 text-sm font-semibold text-white hover:bg-indigo-700'>
                            Create account
                        </button>
                    </form>
                </div>}
        </div>
    )
}

export default FormsLayout
