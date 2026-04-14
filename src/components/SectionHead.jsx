import React from 'react'

export function ArrowBtns() {
  return (
    <div className="flex gap-2">
      <button className="w-9 h-9 rounded-full border-2 border-bdr flex items-center justify-center text-muted hover:border-dark hover:text-dark transition-all">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"><path d="M15 18l-6-6 6-6"/></svg>
      </button>
      <button className="w-9 h-9 rounded-full bg-lime flex items-center justify-center text-dark hover:bg-lime-dark transition-all">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"><path d="M9 18l6-6-6-6"/></svg>
      </button>
    </div>
  )
}

export default function SectionHead({ title, arrows = false, children }) {
  return (
    <div className="flex items-center justify-between mb-6">
      <h2 className="text-2xl font-extrabold text-dark">{title}</h2>
      <div className="flex items-center gap-3">
        {children}
        {arrows && <ArrowBtns />}
      </div>
    </div>
  )
}
