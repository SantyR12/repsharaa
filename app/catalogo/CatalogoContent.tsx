'use client'
import { useState } from 'react'
import { useSearchParams } from 'next/navigation'
import Link from 'next/link'
import Image from 'next/image'
import { products, formatPrice } from '@/lib/products'

const cats = [
  { value: '', label: 'Todo' },
  { value: 'mujer',  label: 'Mujer'     },
  { value: 'hombre', label: 'Hombre'    },
  { value: 'new',    label: 'Novedades' },
]

export default function CatalogoContent() {
  const searchParams = useSearchParams()
  const initialCat   = searchParams.get('cat') ?? ''
  const [cat,    setCat]    = useState(initialCat)
  const [sort,   setSort]   = useState('default')

  let filtered = products.filter(p => !cat || p.category === cat)
  if (sort === 'price-asc')  filtered = [...filtered].sort((a, b) => a.price - b.price)
  if (sort === 'price-desc') filtered = [...filtered].sort((a, b) => b.price - a.price)

  return (
    <div className="catalog-layout">
      <aside className="filter-sidebar">
        <div className="filter-group">
          <p className="filter-group-title">Categoría</p>
          {cats.map(c => (
            <label key={c.value} className="filter-label">
              <input type="radio" className="filter-checkbox" name="cat"
                checked={cat === c.value} onChange={() => setCat(c.value)} />
              {c.label}
            </label>
          ))}
        </div>
        <div className="filter-group">
          <p className="filter-group-title">Ordenar por</p>
          {[
            { value: 'default',    label: 'Destacados'   },
            { value: 'price-asc',  label: 'Menor precio' },
            { value: 'price-desc', label: 'Mayor precio' },
          ].map(s => (
            <label key={s.value} className="filter-label">
              <input type="radio" className="filter-checkbox" name="sort"
                checked={sort === s.value} onChange={() => setSort(s.value)} />
              {s.label}
            </label>
          ))}
        </div>
      </aside>

      <div className="catalog-main">
        <div className="catalog-toolbar">
          <p className="catalog-count">{filtered.length} {filtered.length === 1 ? 'prenda' : 'prendas'}</p>
          <div className="catalog-cat-pills">
            {cats.map(c => (
              <button key={c.value} className={`cat-pill ${cat === c.value ? 'active' : ''}`} onClick={() => setCat(c.value)}>
                {c.label}
              </button>
            ))}
          </div>
        </div>

        {filtered.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '4rem', color: 'var(--muted)' }}>No se encontraron prendas</div>
        ) : (
          <div className="catalog-grid">
            {filtered.map(p => (
              <Link key={p.id} href={`/producto/${p.id}`} className="product-card">
                <div className="product-img-wrap" style={{ position: 'relative' }}>
                  <Image src={p.images[0]} alt={p.name} fill style={{ objectFit: 'cover', transition: 'transform .6s cubic-bezier(.25,.46,.45,.94)' }} sizes="33vw" />
                  {p.badge && (
                    <span className={`product-badge ${p.badge === 'Oferta' ? 'sale' : p.badge === 'Nuevo' ? 'new' : ''}`}>
                      {p.badge}
                    </span>
                  )}
                </div>
                <div className="product-info">
                  <p className="prod-category">{p.type}</p>
                  <h4>{p.name}</h4>
                  <p className="prod-price">
                    {p.originalPrice && <span className="prod-price-orig">{formatPrice(p.originalPrice)}</span>}
                    {formatPrice(p.price)}
                  </p>
                  <div className="color-swatches">
                    {p.colors.map(c => (
                      <span key={c.name} className="swatch" style={{ background: c.hex }} title={c.name} />
                    ))}
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
