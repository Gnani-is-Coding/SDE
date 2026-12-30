import React from 'react'
import { mockCourses } from '../mockData'
import Image from 'next/image'

const Card = ({ course }) => {
  const { id, title, level, durationWeeks, thumbnail, description, price } = course
  console.log(course)
  console.log(title, description, level)

  function renderLevelBadges() {
    switch (level) {
      case "Beginner":
        return (<div className='bg-green-100 text-green-800'>{level}</div>)
      case "Intermediate":
        return (<div className='bg-blue-100 text-blue-800'>{level}</div>)
      case "Advanced":
        return (<div className='bg-purple-100 text-purple-800'>{level}</div>)
      default:
        return (<div className='rounded-full px-2 py-0.5 text-xs font-medium'>{level}</div>)
    }
  }

  return (<li className='flex flex-col bg-white border border-slate-200 rounded-xl shadow-sm overflow-hidden'>
    {thumbnail
      ? <Image src={thumbnail} className='aspect-[600/340] w-full object-cover' alt={`thumbnail-${id}`} width={600} height={340} />
      : <div aria-hidden='true' className='aspect-[600/340] w-full bg-slate-200 flex items-center justify-center text-5xl font-semibold text-slate-500'>{title[0]}</div>}
    <div className='p-4 flex flex-col flex-1 gap-2'>
      <h1 className='text-base font-semibold text-slate-900'>{title}</h1>

      <div className='text-[12px] w-[100%] flex justify-between'>
        {renderLevelBadges()}

        <p className='text-xs text-slate-500'>{durationWeeks} Weeks</p>
      </div>
      <p className='text-sm text-slate-600'>{description}</p>
      <p className='text-base font-semibold text-slate-900 / text-green-700'>{price === 0 ? "Free" : price}</p>

      <button className='focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 h-10 w-full rounded-md bg-indigo-600 text-sm font-semibold text-white hover:bg-indigo-700 mt-auto'>Enroll Now</button>
    </div>
  </li>)
}

function Page() {
  return (
    <div className='bg-slate-50 h-max w-screen'>
      <div className='mx-auto max-w-[1100px] p-6'>
        <h1 className='text-xl font-semibold text-slate-900 mb-4'>Popular Courses</h1>
        <ul className='max-w[900px] mx-auto grid grid-cols-[repeat(auto-fill,minmax(280px,1fr))] gap-6'>
          {mockCourses.map((course) => (<Card key={course.id} course={course} />))}
        </ul>
      </div>
    </div>
  )
}

export default Page
