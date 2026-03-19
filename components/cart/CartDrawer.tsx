'use client'
import { useCartStore } from '@/lib/cartStore'
import Link from 'next/link'
import { formatPrice } from '@/lib/products'

export default function CartDrawer() {
  const { items, isOpen, closeCart, removeItem, updateQty, total, totalItems } = useCartStore()

  return (
    <>
      <div className={`drawer-overlay ${isOpen ? 'open' : ''}`} onClick={closeCart} />
      <div className={`cart-drawer ${isOpen ? 'open' : ''}`}>
        <div className="drawer-header">
          <h3>Carrito · {totalItems()} {totalItems() === 1 ? 'pieza' : 'piezas'}</h3>
          <button className="drawer-close" onClick={closeCart}>✕</button>
        </div>

        <div className="drawer-items">
          {items.length === 0 ? (
            <div className="drawer-empty">
              <div className="empty-icon">◈</div>
              <p>Tu carrito está vacío</p>
            </div>
          ) : (
            items.map(item => (
              <div key={item.key} className="drawer-item">
                <div className="drawer-item-img">
                  <div className={`prod-svg-bg ${item.product.bgClass}`} style={{ height: '100%' }} />
                </div>
                <div>
                  <p className="drawer-item-name">{item.product.name}</p>
                  <p className="drawer-item-meta">{item.size} · {item.color}</p>
                  <p className="drawer-item-price">{formatPrice(item.product.price * item.qty)}</p>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '.5rem', marginTop: '.5rem' }}>
                    <button className="cart-qty-btn" onClick={() => updateQty(item.key, item.qty - 1)}>−</button>
                    <span style={{ fontSize: '.85rem' }}>{item.qty}</span>
                    <button className="cart-qty-btn" onClick={() => updateQty(item.key, item.qty + 1)}>+</button>
                    <button className="cart-remove-btn" style={{ marginLeft: '.5rem' }} onClick={() => removeItem(item.key)}>Eliminar</button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {items.length > 0 && (
          <div className="drawer-footer">
            <div className="drawer-total">
              <span>Total</span>
              <span className="drawer-total-amount">{formatPrice(total())}</span>
            </div>
            <Link href="/carrito" className="btn-primary" style={{ width: '100%', justifyContent: 'center', textDecoration: 'none' }} onClick={closeCart}>
              Ver carrito
            </Link>
          </div>
        )}
      </div>
    </>
  )
}
