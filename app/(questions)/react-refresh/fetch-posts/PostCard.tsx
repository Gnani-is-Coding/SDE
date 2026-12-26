import React from 'react'
import { Post } from './page'

type IpostCard = Omit<Post, 'userId' | 'id'>

function PostCard({ title, body }: IpostCard) {
    return (
        < li className='border w-full p-4 flex flex-col gap-4'>
            <h1 className='font-extrabold text-2xl'>{title}</h1>
            <p>{body}</p>
        </li>
    )
}

export default PostCard
