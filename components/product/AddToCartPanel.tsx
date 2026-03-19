'use client'
import { useState } from 'react'
import { useCartStore } from '@/lib/cartStore'
import { createClient } from '@/lib/supabase'
import type { Product } from '@/lib/products'

export default function AddToCartPanel({ product }: { product: Product }) {
  const [selectedSize,  setSelectedSize]  = useState('')
  const [selectedColor, setSelectedColor] = useState(product.colors[0].name)
  const [qty,    setQty]    = useState(1)
  const [error,  setError]  = useState('')
  const [added,  setAdded]  = useState(false)
  const { addItem } = useCartStore()

  async function handleAdd() {
    if (!selectedSize) { setError('Por favor selecciona una talla'); return }
    const supabase = createClient()
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) { window.location.href = '/login'; return }
    setError('')
    addItem(product, selectedSize, selectedColor, qty)
    setAdded(true)
    setTimeout(() => setAdded(false), 2200)
  }

  return (
    <div className="add-to-cart-panel">
      {/* Color */}
      <div style={{ marginBottom: '1.5rem' }}>
        <p className="option-label">Color — <span style={{ color: 'var(--navy)', fontWeight: 400 }}>{selectedColor}</span></p>
        <div className="color-selector">
          {product.colors.map(c => (
            <button key={c.name}
              className={`color-btn ${selectedColor === c.name ? 'selected' : ''}`}
              style={{ background: c.hex }}
              title={c.name}
              onClick={() => setSelectedColor(c.name)}
            />
          ))}
        </div>
      </div>

      {/* Talla */}
      <div style={{ marginBottom: '1.5rem' }}>
        <p className="option-label">
          Talla {selectedSize && `— ${selectedSize}`}
          <span className="size-guide-link" style={{ cursor: 'auto' }}>Guía de tallas</span>
        </p>
        <div className="size-selector">
          {product.sizes.map(s => (
            <button key={s}
              className={`size-btn ${selectedSize === s ? 'selected' : ''}`}
              onClick={() => { setSelectedSize(s); setError('') }}
            >
              {s}
            </button>
          ))}
        </div>
        {error && <p className="size-error">{error}</p>}
      </div>

      {/* Cantidad + Botón */}
      <div className="add-to-cart-row">
        <div className="qty-control">
          <button className="qty-up" onClick={() => setQty(q => Math.min(q + 1, 10))}>+</button>
          <span className="qty-num">{qty}</span>
          <button className="qty-down" onClick={() => setQty(q => Math.max(q - 1, 1))}>−</button>
        </div>
        <button className={`add-cart-btn ${added ? 'added' : ''}`} onClick={handleAdd}>
          {added ? '✓ Agregado' : 'Agregar al carrito'}
        </button>
      </div>
    </div>
  )
}
