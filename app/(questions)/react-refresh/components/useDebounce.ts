import { useCallback, useEffect, useRef } from "react";

export function useDebounce<T extends unknown[]>(cbFunc: (...args: T) => void, delay: number) {
    const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null)

    useEffect(() => {
        return () => { if (timerRef.current) clearTimeout(timerRef.current) }
    }, [])

    return useCallback((...args: T) => {
        if (timerRef.current) {
            clearTimeout(timerRef.current)
        }
        timerRef.current = setTimeout(() => cbFunc(...args), delay)


    }, [cbFunc, delay])
}