'use client'
import React, { useCallback, useEffect, useState } from 'react'
import PostCard from './PostCard'
import useApi, { type Options } from '../components/useApi'
import { useDebounce } from '../components/useDebounce'

const ENDPOINT = "https://jsonplaceholder.typicode.com/posts?_limit=10"
const apiOptions: Options<unknown> = {
    method: 'GET'
}

export type Post = {
    id: number,
    userId: number,
    title: string,
    body: string
}

function Page() {
    const [search, setSearch] = useState<null | string>(null)
    const { status, data: postsData, callApi: callPosts } = useApi<Post[]>(ENDPOINT, apiOptions)

    const filterSearch = useCallback((searchQuery: string) => {
        setSearch(searchQuery)
    }, [])

    const debounceSearch = useDebounce(filterSearch, 400)

    function handleRetry() {
        callPosts()
    }

    useEffect(() => {
        const abortController = new AbortController()

        callPosts(abortController.signal)
        return () => abortController.abort()
    }, [callPosts])

    const filteredPostsData = search && postsData ? (postsData.filter(items => items.title.toLowerCase().includes(search.toLowerCase()))) : postsData
    return (
        <div className='h-screen w-screen py-10 gap-2 flex flex-col items-center'>
            <input type="text" className="border-2 p-2" onChange={(e) => debounceSearch(e.target.value)} />
            <div className='h-full w-3xl border-2 rounded-lg p-4 border-amber-900 '>
                {status === "loading" && (
                    <div>Loading in here ....</div>
                )}
                {status === 'error' && (
                    <div className='flex flex-col gap-4 p-4'>
                        <h1 className='text-red-600'>Oops, something went wrong!</h1>
                        <button className=' p-2 w-fit rounded-xl cursor-pointer bg-blue-400 text-white' onClick={handleRetry}>Try Again :{")"}</button>
                    </div>
                )}
                {status === 'success' && <ul className='h-full overflow-auto'>
                    {filteredPostsData?.map((card: Post) => <PostCard key={card.id} title={card.title} body={card.body} />)}
                </ul>
                }
            </div>
        </div>
    )
}

export default Page
