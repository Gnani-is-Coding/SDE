import React from 'react'

type IRole = "admin" | "member" | "guest"

interface IProps {
  id: string,
  name: string,
  role: IRole,
  avatarUrl?: string,
  onSelect: (id: string) => void

}

function Card({ id, name, role, avatarUrl, onSelect }: IProps) {
  const initial: string = name.split(" ").filter(n => Boolean(n)).map(n => n[0].toUpperCase()).join("")
  return (
    <button onClick={() => onSelect(id)}>
      <span>Name: {name}</span>
      <span>ID: {id}</span>
      <span>Role: {role}</span>
      {avatarUrl ? <img src={avatarUrl} alt={name} /> : <span>
        {initial}</span>}
    </button>
  )
}

export default Card