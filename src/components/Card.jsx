import React from 'react'

function Card({elem}) {
  return (
    <>
    <a href={elem.url} target='_blank'>
        <div className='flex flex-col justify-center items-center grow border-amber-500'> 
        <div className='h-60 w-60 bg-white overflow-hidden rounded-xl'>
        <img src={elem.download_url} alt="img" className='h-full w-full object-cover' />
      </div>
      <h2 className='font-bold text-lg'>{elem.author}</h2>
      </div>
      </a>
    </>
  )
}

export default Card