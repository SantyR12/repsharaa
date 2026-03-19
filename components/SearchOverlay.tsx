'use client'
import { useState, useEffect, useRef } from 'react'
import Link from 'next/link'
import { products } from '@/lib/products'
import { formatPrice } from '@/lib/products'

interface Props { isOpen: boolean; onClose: () => void }

export default function SearchOverlay({ isOpen, onClose }: Props) {
  const [query,   setQuery]   = useState('')
  const inputRef = useRef<HTMLInputElement>(null)

  const results = query.trim().length > 1
    ? products.filter(p =>
        p.name.toLowerCase().includes(query.toLowerCase()) ||
        p.type.toLowerCase().includes(query.toLowerCase()) ||
        p.category.toLowerCase().includes(query.toLowerCase())
      )
    : []

  useEffect(() => {
    if (isOpen) { setTimeout(() => inputRef.current?.focus(), 100); setQuery('') }
  }, [isOpen])

  useEffect(() => {
    const handler = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose() }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [onClose])

  if (!isOpen) return null

  return (
    <div className="search-overlay" onClick={onClose}>
      <div className="search-panel" onClick={e => e.stopPropagation()}>
        <div className="search-input-row">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" style={{ color: 'var(--muted-light)', flexShrink: 0 }}>
            <circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>
          </svg>
          <input
            ref={inputRef}
            className="search-input"
            placeholder="Buscar prendas, colecciones..."
            value={query}
            onChange={e => setQuery(e.target.value)}
          />
          <button className="search-close" onClick={onClose}>✕</button>
        </div>

        {query.trim().length > 1 && (
          <div className="search-results">
            {results.length === 0 ? (
              <p className="search-empty">No se encontraron resultados para "{query}"</p>
            ) : (
              results.map(p => (
                <Link key={p.id} href={`/producto/${p.id}`} className="search-result-item" onClick={onClose}>
                  <div className={`search-result-img ${p.bgClass}`} />
                  <div className="search-result-info">
                    <span className="search-result-name">{p.name}</span>
                    <span className="search-result-meta">{p.type} · {formatPrice(p.price)}</span>
                  </div>
                </Link>
              ))
            )}
          </div>
        )}
      </div>
    </div>
  )
}
