import React from 'react'

export default function LoadingSpinner({ message = 'Loading books…' }) {
  return (
    <div className="flex flex-col items-center justify-center py-24 gap-4 animate-fade-in" role="status">
      <div className="relative w-12 h-12">
        <div className="absolute inset-0 rounded-full border-[3px] border-bdr" />
        <div className="absolute inset-0 rounded-full border-[3px] border-transparent border-t-lime animate-spin-slow" />
      </div>
      <p className="text-sm text-muted font-semibold">{message}</p>
    </div>
  )
}
