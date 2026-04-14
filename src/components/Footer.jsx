import React from 'react'

export default function Footer() {
  return (
    <footer className="w-full py-8 text-center text-xs text-paper/80 font-bold border-t border-bdr bg-footer-dark">
      © {new Date().getFullYear()} Booklett · Data from <a href="https://openlibrary.org" target="_blank" rel="noreferrer" className="text-lime hover:underline">Open Library</a> · Built By Subhash Jha
    </footer>
  )
}
