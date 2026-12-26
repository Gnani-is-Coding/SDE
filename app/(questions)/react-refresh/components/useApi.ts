import React, { useCallback, useState } from 'react'

export type callMethods = "POST" | 'GET' | 'PUT' | 'DELETE'

export interface Options<G> {
    method: callMethods,
    body?: G,
}

export type IStatus = 'idle' | 'loading' | 'success' | 'error'

function useApi<G, B = unknown>(endPoint: string, options: Options<B>) {
    const [status, setstatus] = useState<IStatus>('idle')
    const [error, setError] = useState<unknown>(null)
    const [data, setData] = useState<G | null>(null)

    const callApi = useCallback(async (abortSignal?: AbortSignal) => {
        setError(null)
        setstatus('loading')

        try {
            const response = await fetch(endPoint, { ...options, body: JSON.stringify(options.body), signal: abortSignal })
            if (response.ok) {
                const resData = await response.json()
                setData(resData)
                setstatus('success')
            } else {
                throw new Error(`Error in the request ${response.status}`)
            }
        } catch (e: unknown) {
            if (!(e instanceof DOMException && e.name === 'AbortError')) {
                setError(e)
                setstatus('error')
            }
        }
    }, [endPoint, options])

    return { callApi, error, data, status }

}

export default useApi
