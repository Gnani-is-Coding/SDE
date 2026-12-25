'use client'
import React, { useEffect } from 'react'
import PostCard from './PostCard'
import useApi, { callMethods } from '../components/useApi'

const ENDPOINT = "https://jsonplaceholder.typicode.com/posts?_limit=10"
const apiOptions = {
    method: 'GET' as callMethods
}

export type Post = {
    userId: number,
    title: string,
    body: string
}

function page() {
    const { status, data: postsData, callApi: callPosts, error } = useApi<Post[]>(ENDPOINT, apiOptions)


    function handleRetry() {
        callPosts()
    }

    useEffect(() => {
        const abortController = new AbortController()

        callPosts(abortController.signal)
        return () => abortController.abort()
    }, [callPosts])

    console.log("ERROR", error)
    return (
        <div className='h-screen w-screen py-10 gap-2 flex flex-col items-center'>
            <div className='h-screen w-3xl border-2 rounded-lg p-4 border-amber-900 '>
                {status === "loading" && (
                    <div>Loading in here ....</div>
                )}
                {status === 'error' && (
                    <div className='flex flex-col gap-4 p-4'>
                        <h1 className='text-white'>Ops Somethinf went Wrong !</h1>
                        <button className=' p-2 w-fit rounded-xl cursor-pointer bg-blue-400 text-white' onClick={handleRetry}>Try Again :{")"}</button>
                    </div>
                )}
                {status === 'success' && <ul className='h-max overflow-auto'>
                    {postsData?.map((card: Post, i) => <PostCard key={`${card.userId}-${i}`} title={card.title} body={card.body} />)}
                </ul>
                }
            </div>
        </div>
    )
}

export default page
