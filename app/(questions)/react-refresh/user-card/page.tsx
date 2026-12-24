'use client'

import React, { useState } from 'react'
import { mockUsers } from './mockData'
import Card from '../components/Card'

function Index() {
    const [select, setselected] = useState<string | null>(null)
    return (
        <>
            <h1>Selected card id is: {select}</h1>
            {mockUsers.map((user) => <Card key={user.id} id={user.id} name={user.name} role={user.role} onSelect={(id: string) => setselected(id)}
                avatarUrl={user.avatarUrl}
            />)}
        </>)
}

export default Index