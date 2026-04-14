import React from 'react'
import SectionHead from './SectionHead'

function IconNonFiction() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
      <rect x="2" y="3" width="20" height="14" rx="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/>
    </svg>
  )
}
function IconFiction() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
      <path d="M12 2a10 10 0 1 0 10 10"/><path d="M12 6v6l4 2"/><circle cx="18" cy="6" r="3" fill="currentColor" fillOpacity="0.2"/>
    </svg>
  )
}
function IconHistory() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
      <circle cx="12" cy="12" r="9"/><polyline points="12 7 12 12 15 15"/>
    </svg>
  )
}
function IconPoetry() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
      <path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/>
    </svg>
  )
}
function IconThrill() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
      <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/>
    </svg>
  )
}
function IconBio() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
      <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>
    </svg>
  )
}

const CATEGORIES = [
  { label: 'Non Fiction', value: 'nonfiction',      Icon: IconNonFiction, count: '302K' },
  { label: 'Fiction',     value: 'fiction',          Icon: IconFiction,    count: '115K' },
  { label: 'History',     value: 'history',          Icon: IconHistory,    count: '552K' },
  { label: 'Poetry',      value: 'poetry',           Icon: IconPoetry,     count: '1000K' },
  { label: 'Thrill',      value: 'thriller',         Icon: IconThrill,     count: '60K' },
  { label: 'Biography',   value: 'biography',        Icon: IconBio,        count: '140K' },
]

export default function CategorySection({ activeGenre, onSelectCategory }) {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 pb-10">
      <SectionHead title="Shop by Category" />
      <div className="flex gap-3 flex-wrap">
        {CATEGORIES.map((cat) => (
          <button
            key={cat.value}
            onClick={() => onSelectCategory(cat.value)}
            className={`flex items-center gap-3 bg-paper px-5 py-3.5 rounded-2xl border-2 shadow-card
              hover:shadow-card-hover transition-all duration-150
              ${activeGenre === cat.value ? 'border-lime' : 'border-transparent hover:border-bdr'}`}
          >
            <span className={`${activeGenre === cat.value ? 'text-lime-dark' : 'text-muted'} transition-colors`}>
              <cat.Icon />
            </span>
            <div className="text-left">
              <p className="text-sm font-extrabold text-dark whitespace-nowrap">{cat.label}</p>
              <p className="text-xs text-muted font-semibold">{cat.count} Items</p>
            </div>
          </button>
        ))}
      </div>
    </section>
  )
}
