import React, { useState, useEffect } from 'react'

function CoverLarge({ coverId, title }) {
  const [error, setError] = useState(false)
  if (!coverId || error) {
    return (
      <div className="w-full h-full bg-lime-pale flex flex-col items-center justify-center gap-3 p-4">
        <svg width="36" height="48" viewBox="0 0 24 32" fill="none" stroke="#A8C400" strokeWidth="1.5">
          <rect x="2" y="1" width="20" height="30" rx="2"/>
          <line x1="7" y1="9" x2="17" y2="9"/>
          <line x1="7" y1="14" x2="17" y2="14"/>
          <line x1="7" y1="19" x2="13" y2="19"/>
        </svg>
        <span className="text-xs text-muted text-center leading-tight">{title?.slice(0, 30)}</span>
      </div>
    )
  }
  return (
    <img
      src={`https://covers.openlibrary.org/b/id/${coverId}-L.jpg`}
      alt={title}
      onError={() => setError(true)}
      className="w-full h-full object-cover"
    />
  )
}

export default function BookModal({ book, onClose }) {
  useEffect(() => {
    const fn = (e) => { if (e.key === 'Escape') onClose() }
    document.addEventListener('keydown', fn)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', fn)
      document.body.style.overflow = ''
    }
  }, [onClose])

  if (!book) return null

  const subjects = book.subject?.slice(0, 6) || []
  const olUrl = book.key ? `https://openlibrary.org${book.key}` : null
  const description = book.first_sentence?.value || book.first_sentence || null
  const rating = book.ratings_average ? (Math.round(book.ratings_average * 10) / 10).toFixed(1) : null

  return (
    <div
      className="fixed inset-0 z-50 bg-dark/60 flex items-end sm:items-center justify-center p-0 sm:p-4 animate-fade-in"
      onClick={(e) => e.target === e.currentTarget && onClose()}
      role="dialog" aria-modal="true"
    >
      <div className="bg-paper w-full sm:max-w-lg rounded-t-4xl sm:rounded-3xl overflow-hidden shadow-modal animate-slide-up max-h-[92vh] flex flex-col">

        {/* Drag handle — mobile */}
        <div className="flex justify-center pt-3 pb-1 sm:hidden">
          <div className="w-10 h-1 bg-bdr rounded-full" />
        </div>

        {/* Header */}
        <div className="px-6 pt-4 pb-4 border-b border-bdr flex items-start justify-between gap-4">
          <div className="min-w-0">
            <h2 className="font-extrabold text-xl text-dark leading-snug">{book.title}</h2>
            {book.subtitle && (
              <p className="text-sm text-muted font-semibold mt-0.5 italic">{book.subtitle}</p>
            )}
          </div>
          <button
            onClick={onClose}
            className="w-9 h-9 rounded-xl flex items-center justify-center hover:bg-bg text-muted hover:text-dark transition-colors flex-shrink-0"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
              <path d="M18 6 6 18M6 6l12 12"/>
            </svg>
          </button>
        </div>

        {/* Body */}
        <div className="overflow-y-auto flex-1 p-6">
          <div className="flex gap-5 mb-5">
            {/* Cover */}
            <div className="w-28 h-40 rounded-2xl overflow-hidden flex-shrink-0 shadow-card bg-lime-pale">
              <CoverLarge coverId={book.cover_i} title={book.title} />
            </div>

            {/* Details */}
            <div className="flex-1 space-y-3">
              <Row label="Author"          value={book.author_name?.join(', ') || 'Unknown'} />
              <Row label="First Published" value={book.first_publish_year || '—'} />
              <Row label="Editions"        value={book.edition_count || '—'} />
              <Row label="Pages"           value={book.number_of_pages_median ? `${book.number_of_pages_median} pages` : '—'} />

              {/* Rating */}
              {rating && (
                <div>
                  <p className="text-[10px] text-muted uppercase tracking-widest font-bold mb-1">Rating</p>
                  <div className="flex items-center gap-2">
                    <div className="flex gap-0.5">
                      {[1,2,3,4,5].map((s) => (
                        <svg key={s} width="13" height="13" viewBox="0 0 24 24"
                          fill={s <= Math.round(book.ratings_average) ? '#C2E000' : 'none'}
                          stroke="#C2E000" strokeWidth="1.5">
                          <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                        </svg>
                      ))}
                    </div>
                    <span className="text-sm font-extrabold text-dark">{rating}<span className="text-muted font-semibold"> / 5</span></span>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Description */}
          {description && (
            <div className="mb-4">
              <p className="text-[10px] text-muted uppercase tracking-widest font-bold mb-2">Description</p>
              <p className="text-sm text-dark/70 font-semibold leading-relaxed bg-bg rounded-2xl p-4 line-clamp-4">
                {description}
              </p>
            </div>
          )}

          {/* Subjects */}
          {subjects.length > 0 && (
            <div>
              <p className="text-[10px] text-muted uppercase tracking-widest font-bold mb-2">Subjects</p>
              <div className="flex flex-wrap gap-1.5">
                {subjects.map((s, i) => (
                  <span key={i} className="text-xs px-3 py-1 bg-bg border border-bdr text-dark font-semibold rounded-full">
                    {s}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="px-6 py-4 border-t border-bdr flex gap-2.5">
          {olUrl && (
            <a
              href={olUrl} target="_blank" rel="noopener noreferrer"
              className="flex-1 h-11 bg-dark text-paper text-sm font-bold rounded-2xl
                flex items-center justify-center gap-2 hover:bg-dark-soft transition-all active:scale-[0.98]"
            >
              Open Library
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
                <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>
                <polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/>
              </svg>
            </a>
          )}
          <button
            onClick={onClose}
            className="h-11 px-6 border-2 border-bdr text-muted text-sm font-bold rounded-2xl hover:bg-bg transition-all"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  )
}

function Row({ label, value }) {
  return (
    <div>
      <p className="text-[10px] text-muted uppercase tracking-widest font-bold">{label}</p>
      <p className="text-sm font-extrabold text-dark">{value}</p>
    </div>
  )
}
