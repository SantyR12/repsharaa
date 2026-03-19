'use client'
import { useState } from 'react'
import { useCartStore } from '@/lib/cartStore'
import { formatPrice } from '@/lib/products'
import Link from 'next/link'

export default function CarritoPage() {
  const { items, removeItem, updateQty, subtotal, discount, shipping, total, applyPromo, promoApplied } = useCartStore()
  const [code,     setCode]     = useState('')
  const [promoMsg, setPromoMsg] = useState('')
  const [promoOk,  setPromoOk]  = useState(false)

  function handlePromo() {
    const ok = applyPromo(code)
    if (ok) { setPromoMsg('¡Código aplicado! 10% de descuento'); setPromoOk(true) }
    else    { setPromoMsg('Código inválido. Prueba SHARA10'); setPromoOk(false) }
  }

  if (items.length === 0) return (
    <div className="empty-cart-page">
      <div className="empty-icon">◈</div>
      <h2>Tu carrito está vacío</h2>
      <p>Aún no has agregado ninguna prenda a tu carrito.</p>
      <Link href="/catalogo" className="btn-primary">Explorar colección →</Link>
    </div>
  )

  return (
    <div className="cart-page-grid">
      {/* Items */}
      <div className="cart-items-col">
        <div className="cart-page-header">
          <h1>Mi Carrito</h1>
          <span>{items.length} {items.length === 1 ? 'prenda' : 'prendas'}</span>
        </div>

        {items.map(item => (
          <div key={item.key} className="cart-item">
            <div className="cart-item-thumb">
              <div className={`prod-svg-bg ${item.product.bgClass}`} style={{ height: '100%' }} />
            </div>
            <div>
              <span className="cart-item-name">{item.product.name}</span>
              <p className="cart-item-meta">{item.size} · {item.color}</p>
              <div className="cart-qty-row">
                <button className="cart-qty-btn" onClick={() => updateQty(item.key, item.qty - 1)}>−</button>
                <span className="cart-qty-num">{item.qty}</span>
                <button className="cart-qty-btn" onClick={() => updateQty(item.key, item.qty + 1)}>+</button>
              </div>
            </div>
            <div className="cart-item-price-col">
              <span className="cart-item-price">{formatPrice(item.product.price * item.qty)}</span>
              <button className="cart-remove-btn" onClick={() => removeItem(item.key)}>Eliminar</button>
            </div>
          </div>
        ))}
      </div>

      {/* Resumen */}
      <div className="cart-summary-col">
        <h2>Resumen</h2>
        <div className="summary-lines">
          <div className="summary-line"><span>Subtotal</span><span>{formatPrice(subtotal())}</span></div>
          {discount() > 0 && <div className="summary-line" style={{ color: 'var(--olive)' }}><span>Descuento (10%)</span><span>−{formatPrice(discount())}</span></div>}
          <div className="summary-line"><span>Envío</span><span>{shipping() === 0 ? 'Gratis' : formatPrice(shipping())}</span></div>
          <div className="summary-line total"><span>Total</span><span className="summary-total-amount">{formatPrice(total())}</span></div>
        </div>

        {!promoApplied && (
          <div className="promo-row">
            <input className="promo-input" placeholder="Código de descuento"
              value={code} onChange={e => setCode(e.target.value.toUpperCase())} />
            <button className="promo-btn" onClick={handlePromo}>Aplicar</button>
          </div>
        )}
        {promoMsg && <p className={`promo-msg ${promoOk ? 'success' : 'error'}`}>{promoMsg}</p>}

        <Link href="/checkout" className="checkout-btn" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '.75rem' }}>
          Proceder al pago →
        </Link>

        <div className="cart-perks">
          {[['◈','Pago 100% seguro con Wompi'],['↩','Devoluciones en 15 días'],['✦','Envío gratis desde $250.000']].map(([icon, text]) => (
            <div key={text} className="perk">
              <div className="perk-icon">{icon}</div>
              <span>{text}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
