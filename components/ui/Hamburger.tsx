import React, { useState } from 'react'
import { twMerge } from 'tailwind-merge'

export default function HamburgerMenu({
  isOpen,
  toggleMenu,
  className,
}: {
  isOpen: boolean
  toggleMenu: () => void
  className?: string
}) {
  return (
    <div className={twMerge('flex flex-col   ', className)}>
      {/* Animated Hamburger Button */}
      <button
        onClick={toggleMenu}
        className="flex flex-col justify-center items-center w-12 h-12 bg-white rounded-md shadow-md focus:outline-none z-50"
        aria-label="Toggle menu"
      >
        <div className="space-y-2">
          {/* Top Line */}
          <span
            className={`block h-0.5 w-8 bg-slate-800 transform transition duration-300 ease-in-out ${
              isOpen ? 'rotate-45 translate-y-2.5' : ''
            }`}
          />
          {/* Middle Line */}
          <span
            className={`block h-0.5 w-8 bg-slate-800 transition duration-300 ease-in-out ${
              isOpen ? 'opacity-0 scale-x-0' : ''
            }`}
          />
          {/* Bottom Line */}
          <span
            className={`block h-0.5 w-8 bg-slate-800 transform transition duration-300 ease-in-out ${
              isOpen ? '-rotate-45 -translate-y-2.5' : ''
            }`}
          />
        </div>
      </button>
    </div>
  )
}
