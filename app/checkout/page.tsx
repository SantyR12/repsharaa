'use client'
import { useState } from 'react'
import { useCartStore } from '@/lib/cartStore'
import { formatPrice } from '@/lib/products'
import { createClient } from '@/lib/supabase'

export default function CheckoutPage() {
  const { items, subtotal, discount, shipping, total } = useCartStore()
  const [form, setForm] = useState({ nombre: '', apellido: '', email: '', telefono: '' })
  const [loading, setLoading] = useState(false)
  const [error,   setError]   = useState('')

  function update(field: string, value: string) {
    setForm(f => ({ ...f, [field]: value }))
  }

  async function handleCheckout(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true); setError('')
    try {
      const supabase = createClient()
      const { data: { user } } = await supabase.auth.getUser()
      if (!user) { window.location.href = '/login'; return }

      const reference = `SHARA-${Date.now()}-${Math.random().toString(36).slice(2,7).toUpperCase()}`

      const res = await fetch('/api/checkout/wompi', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          total: total(),
          reference,
          customerData: {
            email:    form.email,
            fullName: `${form.nombre} ${form.apellido}`,
            phone:    form.telefono,
          }
        })
      })

      const data = await res.json()
      if (data.url) window.location.href = data.url
      else setError(data.error ?? 'Error generando el pago')
    } catch (err: any) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  if (items.length === 0) {
    if (typeof window !== 'undefined') window.location.href = '/carrito'
    return null
  }

  return (
    <div className="checkout-grid">
      {/* Formulario */}
      <div className="checkout-form-col">
        <h1 className="checkout-title">Datos de <em>envío</em></h1>
        <form onSubmit={handleCheckout} className="checkout-form">
          <div className="checkout-row">
            <div className="form-group">
              <label className="form-label">Nombre</label>
              <input className="form-input" value={form.nombre}
                onChange={e => update('nombre', e.target.value)} required placeholder="Tu nombre" />
            </div>
            <div className="form-group">
              <label className="form-label">Apellido</label>
              <input className="form-input" value={form.apellido}
                onChange={e => update('apellido', e.target.value)} required placeholder="Tu apellido" />
            </div>
          </div>
          <div className="form-group">
            <label className="form-label">Correo electrónico</label>
            <input className="form-input" type="email" value={form.email}
              onChange={e => update('email', e.target.value)} required placeholder="tu@correo.com" />
          </div>
          <div className="form-group">
            <label className="form-label">Teléfono</label>
            <input className="form-input" type="tel" value={form.telefono}
              onChange={e => update('telefono', e.target.value)} required placeholder="+57 300 000 0000" />
          </div>

          {error && <p className="form-error">{error}</p>}

          <button type="submit" className="checkout-btn" disabled={loading}>
            {loading ? 'Procesando...' : '→ Ir a pagar con Wompi'}
          </button>
        </form>
      </div>

      {/* Resumen */}
      <div className="checkout-summary-col">
        <h2 style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: '1.4rem', fontWeight: 300, color: 'var(--navy)', marginBottom: '1.5rem' }}>
          Resumen del pedido
        </h2>
        {items.map(item => (
          <div key={item.key} style={{ display: 'flex', justifyContent: 'space-between', padding: '.75rem 0', borderBottom: '1px solid var(--border-light)', fontSize: '.85rem' }}>
            <div>
              <p style={{ color: 'var(--navy)' }}>{item.product.name}</p>
              <p style={{ color: 'var(--muted-light)', fontSize: '.72rem', letterSpacing: '.1em' }}>{item.size} · {item.color} · ×{item.qty}</p>
            </div>
            <span style={{ color: 'var(--navy)', fontFamily: "'Cormorant Garamond',serif" }}>
              {formatPrice(item.product.price * item.qty)}
            </span>
          </div>
        ))}
        <div style={{ marginTop: '1rem' }}>
          {discount() > 0 && (
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '.85rem', padding: '.4rem 0', color: 'var(--olive)' }}>
              <span>Descuento</span><span>−{formatPrice(discount())}</span>
            </div>
          )}
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '.85rem', padding: '.4rem 0', color: 'var(--muted)' }}>
            <span>Envío</span><span>{shipping() === 0 ? 'Gratis' : formatPrice(shipping())}</span>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', padding: '1rem 0', borderTop: '1px solid var(--border)', marginTop: '.5rem' }}>
            <span style={{ fontWeight: 400, color: 'var(--navy)' }}>Total</span>
            <span style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: '1.4rem', color: 'var(--navy)' }}>{formatPrice(total())}</span>
          </div>
        </div>
      </div>
    </div>
  )
}
