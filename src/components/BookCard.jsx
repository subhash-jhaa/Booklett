import React, { useState } from 'react'

function CoverImg({ coverId, title, size = 'M' }) {
  const [error, setError] = useState(false)
  if (!coverId || error) {
    return (
      <div className="w-full h-full bg-lime-pale flex flex-col items-center justify-center gap-2 p-2">
        <svg width="24" height="32" viewBox="0 0 24 32" fill="none" stroke="#A8C400" strokeWidth="1.5">
          <rect x="2" y="1" width="20" height="30" rx="2"/>
          <line x1="7" y1="9"  x2="17" y2="9"/>
          <line x1="7" y1="14" x2="17" y2="14"/>
          <line x1="7" y1="19" x2="13" y2="19"/>
        </svg>
        <span className="text-[9px] text-muted text-center leading-tight px-1 line-clamp-2">{title?.slice(0, 18)}</span>
      </div>
    )
  }
  return (
    <img
      src={`https://covers.openlibrary.org/b/id/${coverId}-${size}.jpg`}
      alt={title}
      onError={() => setError(true)}
      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
      loading="lazy"
    />
  )
}

export default function BookCard({ book, onClick, index, variant = 'grid' }) {
  const isList = variant === 'list'
  
  const rating = book.ratings_average
    ? (Math.round(book.ratings_average * 10) / 10).toFixed(1)
    : null
  const reviews = book.ratings_count
    ? book.ratings_count > 1000
      ? `${(book.ratings_count / 1000).toFixed(1)}K`
      : book.ratings_count
    : null

  const description = book.first_sentence?.value || book.first_sentence || null

  return (
    <div
      className={`book-card-animate bg-paper rounded-2xl overflow-hidden shadow-card hover:shadow-card-hover
        transition-all duration-250 cursor-pointer group flex ${isList ? 'flex-row h-auto sm:min-h-[14rem]' : 'flex-col h-full'}`}
      style={{ animationDelay: `${Math.min(index * 50, 500)}ms` }}
      onClick={() => onClick(book)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => e.key === 'Enter' && onClick(book)}
    >
      {/* ── Cover Image ── */}
      <div className={`relative overflow-hidden flex-shrink-0 bg-lime-pale ${isList ? 'w-32 sm:w-44' : 'w-full aspect-[3/4]'}`}>
        <CoverImg coverId={book.cover_i} title={book.title} size={isList ? 'L' : 'M'} />
      </div>
      {/* ── Info ── */}
      <div className={`flex flex-col flex-1 min-w-0 ${isList ? 'p-5 sm:p-6' : 'p-3.5'}`}>

        <div className="flex items-center justify-between gap-4 mb-2">
          {/* Rating row */}
          <div className="flex items-center gap-2">
            {rating && (
              <span className="flex items-center gap-1 bg-lime text-dark text-[10px] sm:text-xs font-extrabold px-2.5 py-0.5 rounded-full">
                <svg width="10" height="10" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                </svg>
                {rating}
              </span>
            )}
            {reviews && (
              <span className="text-[10px] sm:text-xs text-muted font-semibold">{reviews} Reviews</span>
            )}
            {!rating && (
              <span className="text-[10px] sm:text-xs text-muted/60 font-semibold">No rating</span>
            )}
          </div>
          
          {isList && book.edition_count && (
            <span className="hidden sm:inline-block text-[10px] sm:text-xs text-muted font-bold uppercase tracking-wider">
              {book.edition_count} Editions
            </span>
          )}
        </div>

        {/* Author */}
        <p className="text-xs text-muted font-bold mb-0.5 truncate uppercase tracking-tight">
          {book.author_name?.[0] || 'Unknown Author'}
        </p>

        {/* Title */}
        <h3 className={`font-extrabold text-dark leading-snug mb-2 group-hover:text-lime-dark transition-colors ${isList ? 'text-lg sm:text-2xl line-clamp-1 py-1' : 'text-sm sm:text-base line-clamp-2'}`}>
          {book.title}
        </h3>

        {/* Brief Description - NEW (Perfection requirement) */}
        {isList && description && (
          <p className="text-sm text-muted font-medium line-clamp-2 mb-4 hidden sm:block">
            {description}
          </p>
        )}

        {/* Stats Row */}
        <div className={`flex items-center gap-3 ${isList ? 'mt-3 mb-0' : 'mt-auto mb-3'}`}>
          {book.first_publish_year && (
            <span className="text-xs text-muted font-bold">{book.first_publish_year}</span>
          )}
          {book.first_publish_year && book.number_of_pages_median && (
            <span className="text-muted/40 text-[10px]">●</span>
          )}
          {book.number_of_pages_median && (
            <span className="text-xs sm:text-sm font-extrabold text-dark">{book.number_of_pages_median} pages</span>
          )}
        </div>

        {/* Modal CTA (Grid only for less clutter in list since whole card is clickable) */}
        {!isList && (
          <button
            onClick={(e) => { e.stopPropagation(); onClick(book) }}
            className="w-full py-2.5 bg-dark text-paper text-sm font-bold rounded-xl
              hover:bg-dark-soft transition-all active:scale-95 flex items-center justify-center gap-2"
          >
            View Details
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
              <path d="M5 12h14M12 5l7 7-7 7"/>
            </svg>
          </button>
        )}
      </div>
    </div>
  )
}
