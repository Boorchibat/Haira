import Image from 'next/image'
import React from 'react'

export const ThirdPage = ({ setPage }: { setPage: (page: number) => void }) => {
  return (
    <div className="w-full shrink-0 flex flex-col items-center justify-center text-center px-6 text-[#873F4D]">
         <p className="tracking-[0.3em] text-xs mb-5">DECEMBER 25, 2026</p>
         <h1 className="text-4xl md:text-6xl italic mb-3">Hi Bumdaria ♡</h1>
         <p className="italic text-xl mb-8">I made something for you</p>
         <Image src="/heart.svg" alt="" width={64} height={64} />
         <button
           onClick={() => setPage(3)}
           className="mt-8 cursor-pointer rounded-full bg-[#873F4D] px-6 py-3 italic text-white shadow-lg"
         >
           Open your surprise ›
         </button>
       </div>
  )
}
