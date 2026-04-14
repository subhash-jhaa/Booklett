import React, { useState, useEffect, useRef } from 'react'

export default function SearchBar({ onSearch, loading }) {
  const [query, setQuery] = useState('')
  const inputRef = useRef(null)

  useEffect(() => {
    const t = setTimeout(() => { if (query.trim().length > 2) onSearch(query.trim()) }, 500)
    return () => clearTimeout(t)
  }, [query, onSearch])

  function handleSubmit(e) {
    e.preventDefault()
    if (query.trim()) onSearch(query.trim())
  }

  function handleClear() {
    setQuery('')
    inputRef.current?.focus()
    onSearch('')
  }

  return (
    <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <form 
        onSubmit={handleSubmit} 
        className="w-full relative group bg-paper rounded-3xl shadow-lg ring-1 ring-dark/5 transition-all duration-300 focus-within:shadow-xl focus-within:ring-dark/10"
        role="search"
      >
        <div className="relative flex items-center h-16 sm:h-20">
          {/* Search icon */}
          <span className="absolute left-6 text-muted group-focus-within:text-dark transition-colors pointer-events-none">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
              <circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>
            </svg>
          </span>

          {/* Input */}
          <input
            ref={inputRef}
            id="book-search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search for books, authors, or genres..."
            autoComplete="off"
            className="w-full h-full pl-16 pr-32 sm:pr-40 bg-transparent border-none outline-none
              text-dark placeholder-muted font-sans text-lg font-semibold
              transition-all"
          />

          {/* Controls Container */}
          <div className="absolute right-2 flex items-center gap-2">
            {/* Clear */}
            {query && (
              <button
                type="button"
                onClick={handleClear}
                aria-label="Clear"
                className="hidden sm:flex w-10 h-10 items-center justify-center text-muted hover:text-dark transition-colors rounded-full hover:bg-bg"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                  <path d="M18 6 6 18M6 6l12 12"/>
                </svg>
              </button>
            )}

            {/* Submit */}
            <button
              type="submit"
              disabled={loading}
              className="h-12 sm:h-14 px-8 sm:px-10 bg-dark text-paper text-sm font-black rounded-2xl
                hover:bg-dark-soft disabled:opacity-50 transition-all active:scale-[0.98] flex items-center gap-2 shadow-md hover:shadow-lg"
            >
              {loading ? (
                <svg className="animate-spin w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                  <path d="M21 12a9 9 0 1 1-6.219-8.56"/>
                </svg>
              ) : (
                'Search'
              )}
            </button>
          </div>
        </div>
      </form>
    </div>
  )
}

