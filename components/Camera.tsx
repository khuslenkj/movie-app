import React from 'react'

export const Camera = () => {
  return (
    <div className='min-w-87.5 max-w-118 rounded-2xl p-6 border border-[#E5E5E5] dark:border-[#525252] '>
        <div className='w-full h-72 rounded-xl mb-5 bg-black '></div>
        <div className='w-full h-12 rounded-xl mb-4 bg-black dark:bg-white'></div>
        <div className='text-xs font-normal text-[#737373] dark:text-[#A1A1A1] '>Camera access requires HTTPS or localhost. Scan only Box Office tickets. The camera stops after a successful scan.</div>
    </div>
  )
}
