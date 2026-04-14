import React from 'react'

export default function ErrorMessage({ message, onRetry }) {
  return (
    <div className="flex justify-center py-16 animate-fade-in px-4" role="alert">
      <div className="bg-paper rounded-3xl p-8 max-w-sm w-full text-center shadow-card border border-red-100">
        <div className="w-14 h-14 bg-red-50 rounded-full flex items-center justify-center mx-auto mb-4">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#DC2626" strokeWidth="2.2" strokeLinecap="round">
            <circle cx="12" cy="12" r="10"/><path d="M12 8v4M12 16h.01"/>
          </svg>
        </div>
        <h3 className="font-extrabold text-dark text-lg mb-2">Something went wrong</h3>
        <p className="text-sm text-muted font-semibold mb-6 leading-relaxed">
          {message || 'Could not reach the Open Library API. Please check your connection.'}
        </p>
        {onRetry && (
          <button
            onClick={onRetry}
            className="w-full h-11 bg-dark text-paper text-sm font-bold rounded-xl hover:bg-dark-soft transition-all active:scale-95"
          >
            Try Again
          </button>
        )}
      </div>
    </div>
  )
}
