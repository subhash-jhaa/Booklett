import React from 'react'
import BookCard from './BookCard'

export default function BookGrid({ books, onBookClick, viewMode = 'grid' }) {
  if (!books?.length) return null
  const isList = viewMode === 'list'
  
  return (
    <div className={isList 
      ? "flex flex-col gap-6" 
      : "grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-6"
    }>
      {books.map((book, i) => (
        <BookCard 
          key={book.key || i} 
          book={book} 
          onClick={onBookClick} 
          index={i} 
          variant={viewMode}
        />
      ))}
    </div>
  )
}
