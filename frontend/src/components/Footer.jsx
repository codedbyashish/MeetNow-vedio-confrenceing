import React from 'react'

const Footer = () => {
  return (
    <div>
      <footer className='mx-auto mb-4 mt-10  flex w-[calc(100%-1rem)] max-w-6xl flex-col items-center justify-between gap-3 rounded-3xl border border-white/40 bg-transparent px-4 py-4 shadow-lg shadow-black/5 backdrop-blur-2xl sm:w-[calc(100%-2rem)] sm:px-6 md:flex-row md:gap-4 md:rounded-full'>
      <p className='text-center text-sm text-gray-500'>
        &copy; {new Date().getFullYear()} MeetNow. All rights reserved.
      </p>
      </footer>
    </div>
  )
}

export default Footer
