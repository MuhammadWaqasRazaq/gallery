import React from 'react'

function Button() {
  return (
    <>
     <div className='flex justify-center items-center p-4 gap-3'>

        <button className='bg-amber-400 text-black rounded px-4 py-2 cursor-pointer active:scale-95' onClick={pageDown}>Prev</button>
        <button>page {page}</button>
        <button className='bg-amber-400 text-black rounded px-4 py-2 cursor-pointer active:scale-95' onClick={pageUp}>Next</button>
      </div>
    </>
  )
}

export default Button