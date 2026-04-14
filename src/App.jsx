import React, { useState, useEffect, useCallback } from 'react'
import Navbar from './components/Navbar'
import SearchBar from './components/SearchBar'
import BookGrid from './components/BookGrid'
import LoadingSpinner from './components/LoadingSpinner'
import ErrorMessage from './components/ErrorMessage'
import BookModal from './components/BookModal'

// New nested components
import Hero from './components/Hero'
import CategorySection from './components/CategorySection'
import BestSellerSection from './components/BestSellerSection'
import Footer from './components/Footer'
import SectionHead from './components/SectionHead'

const DEFAULT_QUERY = 'popular fiction'

export default function App() {
  const [books, setBooks]               = useState([])
  const [loading, setLoading]           = useState(false)
  const [error, setError]               = useState(null)
  const [query, setQuery]               = useState(DEFAULT_QUERY)
  const [activeGenre, setActiveGenre]   = useState('')
  const [activeSidebar, setActiveSidebar] = useState('')
  const [selectedBook, setSelectedBook] = useState(null)
  const [viewMode, setViewMode]         = useState('grid') // 'grid' | 'list'

  const fetchBooks = useCallback(async (q, genre, sort = '') => {
    const searchQ = q || genre || DEFAULT_QUERY
    setLoading(true)
    setError(null)
    try {
      const params = new URLSearchParams({
        q: searchQ, limit: 24,
        fields: 'key,title,subtitle,author_name,cover_i,first_publish_year,number_of_pages_median,edition_count,subject,language,ratings_average,ratings_count,first_sentence',
      })
      if (sort) params.set('sort', sort)
      const res = await fetch(`https://openlibrary.org/search.json?${params}`)
      if (!res.ok) throw new Error(`API error: ${res.status}`)
      const data = await res.json()
      const filtered = (data.docs || []).filter(b => 
        b.title !== 'Смерть Ивана Ильича' && 
        b.title !== 'The Death of Ivan Ilyich'
      )
      
      setBooks(filtered)
    } catch (err) {
      setError(err.message || 'Failed to fetch books.')
      setBooks([])
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => { fetchBooks(DEFAULT_QUERY, '') }, [fetchBooks])

  const handleSearch = useCallback((q) => {
    setQuery(q); setActiveGenre(''); setActiveSidebar('')
    fetchBooks(q, '')
  }, [fetchBooks])

  const handleCategory = useCallback((genre) => {
    setActiveGenre(genre); setActiveSidebar(genre); setQuery('')
    fetchBooks('', genre, genre ? 'readinglog' : '')
  }, [fetchBooks])

  const handleSidebar = useCallback((genre) => {
    setActiveSidebar(genre); setActiveGenre(genre); setQuery('')
    fetchBooks('', genre, genre ? 'readinglog' : '')
  }, [fetchBooks])

  const resetToHome = useCallback(() => {
    setActiveGenre('')
    setActiveSidebar('')
    fetchBooks(DEFAULT_QUERY, '')
  }, [fetchBooks])

  // Derived slices
  const featured      = books[0] || null
  const featuredBooks = books.slice(0, 18)
  const bestSellers   = books.slice(0, 4)

  return (
    <div className="min-h-screen bg-bg font-sans">
      <Navbar
        onHome={resetToHome}
      />

      {/* 1. Hero Section */}
      <Hero featured={featured} onOpenBook={setSelectedBook} />

      {/* 2. Search Section */}
      <SearchBar onSearch={handleSearch} loading={loading} />

      {/* 3. Categories Section */}
      <CategorySection activeGenre={activeGenre} onSelectCategory={handleCategory} />

      {/* 4. Results Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-10">
        <SectionHead 
          title={
            query && query !== DEFAULT_QUERY 
              ? `Search Results for "${query}"` 
              : activeGenre 
                ? `${activeGenre.charAt(0).toUpperCase() + activeGenre.slice(1)} Books` 
                : 'Featured Books'
          } 
        >
          <div className="flex bg-bg border border-bdr rounded-xl p-1 shadow-sm">
            <button
              onClick={() => setViewMode('grid')}
              className={`p-1.5 rounded-lg transition-all ${viewMode === 'grid' ? 'bg-paper text-dark shadow-sm' : 'text-muted hover:text-dark'}`}
              title="Grid View"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
                <rect x="3" y="3" width="7" height="7" /><rect x="14" y="3" width="7" height="7" />
                <rect x="14" y="14" width="7" height="7" /><rect x="3" y="14" width="7" height="7" />
              </svg>
            </button>
            <button
              onClick={() => setViewMode('list')}
              className={`p-1.5 rounded-lg transition-all ${viewMode === 'list' ? 'bg-paper text-dark shadow-sm' : 'text-muted hover:text-dark'}`}
              title="List View"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
                <line x1="8" y1="6" x2="21" y2="6" /><line x1="8" y1="12" x2="21" y2="12" /><line x1="8" y1="18" x2="21" y2="18" />
                <line x1="3" y1="6" x2="3.01" y2="6" /><line x1="3" y1="12" x2="3.01" y2="12" /><line x1="3" y1="18" x2="3.01" y2="18" />
              </svg>
            </button>
          </div>
        </SectionHead>

        {loading && <LoadingSpinner message={`Searching for "${query || activeGenre || 'books'}"…`} />}
        {!loading && error && (
          <ErrorMessage 
            message={error} 
            onRetry={() => fetchBooks(query, activeGenre, activeGenre ? 'readinglog' : '')} 
          />
        )}
        {!loading && !error && books.length === 0 && (
          <div className="py-20 text-center">
            <p className="text-3xl mb-3">📚</p>
            <h3 className="font-extrabold text-xl text-dark mb-1">No books found</h3>
            <p className="text-muted font-semibold text-sm">Try a different search or category</p>
          </div>
        )}
        {!loading && !error && (
          <BookGrid 
            books={query && query !== DEFAULT_QUERY ? books : featuredBooks} 
            onBookClick={setSelectedBook} 
            viewMode={viewMode}
          />
        )}
      </section>

      {/* 5. Best Selling Section */}
      {!loading && !error && books.length > 0 && (!query || query === DEFAULT_QUERY) && (
        <BestSellerSection 
          bestSellers={bestSellers} 
          activeSidebar={activeSidebar} 
          handleSidebar={handleSidebar} 
          onOpenBook={setSelectedBook} 
        />
      )}

      {/* 6. Footer Section */}
      <Footer />

      {/* Modal */}
      {selectedBook && <BookModal book={selectedBook} onClose={() => setSelectedBook(null)} />}
    </div>
  )
}
