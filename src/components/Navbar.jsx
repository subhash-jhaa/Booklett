import React from 'react'

export default function Navbar({ onHome, onAbout }) {
  return (
    <nav className="sticky top-0 z-50 bg-paper shadow-nav">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">

        {/* ── Logo ── */}
        <button onClick={onHome} className="flex items-center gap-2 flex-shrink-0 group">
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" className="flex-shrink-0">
            <rect width="24" height="24" rx="6" fill="#1A1E26" />
            <path d="M6 18.5A2 2 0 0 1 8 17H18" stroke="#fff" strokeWidth="1.8" strokeLinecap="round"/>
            <path d="M8 5H18v14H8A2 2 0 0 1 6 17V7a2 2 0 0 1 2-2z" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
          <span className="font-extrabold text-[17px] text-dark tracking-tight">Booklett</span>
        </button>

        {/* ── Nav Links ── */}
        <div className="hidden md:flex items-center gap-1">
          {/* Nav links can be added here if needed in the future */}
        </div>

        {/* ── Right Actions ── */}
        <div className="flex items-center gap-2 flex-shrink-0">
          {/* Sign In or other actions can go here */}
        </div>
      </div>
    </nav>
  )
}
