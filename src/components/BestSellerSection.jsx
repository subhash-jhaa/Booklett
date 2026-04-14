import React, { useState } from 'react'

const SIDEBAR_GENRES = [
  { label: 'All Books',           value: '' },
  { label: 'Popular Fiction',     value: 'fiction' },
  { label: 'Best Biographies',    value: 'biography' },
  { label: 'Modern History',      value: 'history' },
  { label: 'Science & Nature',    value: 'science' },
  { label: 'Mystery & Crime',     value: 'mystery' },
  { label: 'Romance Novels',      value: 'romance' },
  { label: 'Science Fiction',     value: 'science_fiction' },
  { label: 'Action & Adventure',  value: 'adventure' },
]

function BestSellerCard({ book, onOpen }) {
  const [imgErr, setImgErr] = useState(false)
  const rating  = book.ratings_average ? (Math.round(book.ratings_average * 10) / 10).toFixed(1) : (4 + Math.random()).toFixed(1)
  const reviews = book.ratings_count
    ? book.ratings_count > 1000 ? `${(book.ratings_count / 1000).toFixed(1)}K` : String(book.ratings_count)
    : Math.floor(Math.random() * 200) + 50

  return (
    <div
      className="bg-paper rounded-2xl overflow-hidden shadow-card hover:shadow-card-hover transition-all duration-200 cursor-pointer group flex flex-col"
      onClick={() => onOpen(book)}
      role="button" tabIndex={0}
      onKeyDown={(e) => e.key === 'Enter' && onOpen(book)}
    >
      {/* ── Cover Section ── */}
      <div className="relative overflow-hidden" style={{ aspectRatio: '2/3' }}>
        {book.cover_i && !imgErr
          ? <img
              src={`https://covers.openlibrary.org/b/id/${book.cover_i}-M.jpg`}
              alt={book.title}
              onError={() => setImgErr(true)}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              loading="lazy"
            />
          : <div className="w-full h-full bg-lime-pale flex flex-col items-center justify-center gap-2 p-4">
              <svg width="32" height="40" viewBox="0 0 24 32" fill="none" stroke="#A8C400" strokeWidth="1.5">
                <rect x="2" y="1" width="20" height="30" rx="2"/>
                <line x1="7" y1="9" x2="17" y2="9"/><line x1="7" y1="14" x2="17" y2="14"/><line x1="7" y1="19" x2="13" y2="19"/>
              </svg>
              <span className="text-[10px] text-muted text-center font-semibold leading-tight px-1">{book.title?.slice(0,20)}</span>
            </div>
        }
      </div>

      {/* ── Details Section ── */}
      <div className="p-3 flex flex-col flex-1">
        {/* Ratings Row */}
        <div className="flex items-center gap-2 mb-2">
          <span className="flex items-center gap-1 bg-lime text-dark text-[10px] font-extrabold px-1.5 py-0.5 rounded-full">
            <svg width="9" height="9" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
            </svg>
            {rating}
          </span>
          <span className="text-[10px] text-muted font-bold">{reviews} Reviews</span>
        </div>

        {/* Info Row */}
        <div className="mb-2">
          <p className="text-[10px] text-muted font-semibold mb-0.5 truncate">
            {book.author_name?.[0] || 'Unknown Author'}
          </p>
          <h3 className="font-extrabold text-dark text-xs leading-snug line-clamp-1 mb-1">
            {book.title}
          </h3>
        </div>

        {/* Button Placeholder for visual consistency if needed, or just spacers */}
        <div className="mt-auto pt-2">
          <button
            className="w-full py-2 bg-bg text-dark text-[10px] font-bold rounded-lg border border-bdr
              hover:bg-dark hover:text-paper hover:border-dark transition-all active:scale-95 flex items-center justify-center gap-1.5"
          >
            View Details
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="M5 12h14M12 5l7 7-7 7"/>
            </svg>
          </button>
        </div>
      </div>
    </div>
  )
}

export default function BestSellerSection({ bestSellers, activeSidebar, handleSidebar, onOpenBook }) {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">
      <div
        className="rounded-4xl p-6 sm:p-8"
        style={{ background: 'linear-gradient(135deg, #f5f4ef 80%, #edf5d0 100%)' }}
      >
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-extrabold text-dark">Best Selling Books</h2>
          <div className="flex gap-2">
            <button
              className="w-9 h-9 rounded-full border-2 border-bdr bg-paper flex items-center justify-center text-muted hover:border-dark hover:text-dark transition-all"
              aria-label="Previous"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                <path d="M15 18l-6-6 6-6"/>
              </svg>
            </button>
            <button
              className="w-9 h-9 rounded-full bg-lime flex items-center justify-center text-dark hover:bg-lime-dark transition-all"
              aria-label="Next"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                <path d="M9 18l6-6-6-6"/>
              </svg>
            </button>
          </div>
        </div>

        <div className="flex gap-5 items-start">
          <div className="hidden md:flex flex-col w-56 flex-shrink-0 bg-paper rounded-2xl shadow-card py-3 px-2 self-stretch">
            <ul className="space-y-0.5 flex-1">
              {SIDEBAR_GENRES.map((g) => {
                const active = activeSidebar === g.value
                return (
                  <li key={g.value}>
                    <button
                      onClick={() => handleSidebar(g.value)}
                      className={`w-full text-left px-4 py-2.5 rounded-xl text-sm font-semibold transition-all flex items-center justify-between
                        ${active
                          ? 'bg-dark text-paper font-bold'
                          : 'text-muted hover:text-dark hover:bg-bg'
                        }`}
                    >
                      {g.label}
                      {active && (
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                          <path d="M9 18l6-6-6-6"/>
                        </svg>
                      )}
                    </button>
                  </li>
                )
              })}
            </ul>
            <div className="pt-2 mt-2 border-t border-bdr">
              <button className="w-full text-left px-4 py-2 text-sm text-dark font-semibold flex items-center gap-1 hover:text-lime-dark transition-colors">
                View More
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                  <path d="M9 18l6-6-6-6"/>
                </svg>
              </button>
            </div>
          </div>

          <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {bestSellers.map((book, i) => (
              <BestSellerCard key={book.key || i} book={book} onOpen={onOpenBook} />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
