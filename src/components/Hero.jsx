import React, { useState } from 'react'

function WaveBg() {
  const paths = Array.from({ length: 16 }, (_, i) => {
    const x = 350 + i * 55
    return `M${x} -80 C${x - 90} 150, ${x + 110} 280, ${x - 70} 480 S${x + 100} 700, ${x - 50} 900`
  })
  return (
    <svg
      className="absolute inset-0 w-full h-full pointer-events-none"
      viewBox="0 0 1200 700"
      preserveAspectRatio="xMidYMid slice"
      fill="none"
      aria-hidden="true"
    >
      {paths.map((d, i) => (
        <path key={i} d={d} stroke="#9CA3AF" strokeWidth="1.2" opacity="0.09" />
      ))}
    </svg>
  )
}

function HeroCover({ book }) {
  const [err, setErr] = useState(false)
  if (!book) return null
  return (
    <div className="absolute right-[-20px] bottom-0 w-36 h-48 sm:w-40 sm:h-56 rounded-2xl overflow-hidden shadow-2xl border-4 border-paper"
      style={{ transform: 'rotate(-3deg)' }}>
      {book.cover_i && !err
        ? <img src={`https://covers.openlibrary.org/b/id/${book.cover_i}-L.jpg`} alt={book.title}
            onError={() => setErr(true)} className="w-full h-full object-cover" />
        : <div className="w-full h-full bg-lime-pale flex items-center justify-center p-3">
            <span className="text-xs text-muted text-center font-bold">{book.title?.slice(0, 24)}</span>
          </div>
      }
    </div>
  )
}

export default function Hero({ featured, onOpenBook }) {
  return (
    <section className="relative overflow-hidden bg-bg min-h-[340px] flex items-center">
      <WaveBg />
      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 w-full py-10 sm:py-14
        flex flex-col sm:flex-row items-center justify-between gap-8">

        {/* Left — illustration + cover */}
        <div className="relative flex items-end justify-center sm:justify-start w-full sm:w-auto">
          <div className="relative">
            <img
              src="/hero_reader.png"
              alt="Person reading a book"
              className="h-56 sm:h-72 w-auto object-contain select-none"
              draggable="false"
              onError={(e) => { e.target.style.display = 'none' }}
            />
            <HeroCover book={featured} />
          </div>
        </div>

        {/* Right — book info */}
        <div className="flex-1 max-w-md text-center sm:text-left">
          {featured ? (
            <>
              <p className="text-sm text-muted font-semibold mb-1 uppercase tracking-wider">Featured Book</p>
              <h1 className="font-black text-4xl sm:text-5xl text-dark leading-[1.1] mb-2">
                {featured.author_name?.[0]?.split(' ')
                  .map((w, i, a) => i < a.length - 1 ? <span key={i}>{w}<br/></span> : <span key={i}>{w}</span>)
                || 'Book Explorer'}
              </h1>
              <p className="text-muted font-semibold mb-6 text-sm">
                {featured.title}
              </p>
              <div className="flex items-center gap-3 justify-center sm:justify-start">
                <button
                  onClick={() => onOpenBook(featured)}
                  className="px-8 py-2.5 bg-dark text-paper font-extrabold rounded-full hover:bg-dark-soft transition-all flex items-center gap-2 shadow-md"
                >
                  View Recommendation
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                    <path d="M5 12h14M12 5l7 7-7 7"/>
                  </svg>
                </button>
              </div>
            </>
          ) : (
            <>
              <h1 className="font-black text-5xl text-dark leading-tight mb-3">Find Your<br/>Next Read</h1>
              <p className="text-muted font-semibold">Searching for books…</p>
            </>
          )}
        </div>
      </div>
    </section>
  )
}
