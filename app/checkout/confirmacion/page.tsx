'use client'
import { useSearchParams } from 'next/navigation'
import { useEffect, Suspense } from 'react'
import { useCartStore } from '@/lib/cartStore'
import Link from 'next/link'

function Confirmacion() {
  const params     = useSearchParams()
  const ref        = params.get('ref') ?? ''
  const status     = params.get('status') ?? ''
  const isApproved = !!ref || status === 'APPROVED'

  useEffect(() => {
    if (isApproved) {
      const currentItems = useCartStore.getState().items
      currentItems.forEach(item => useCartStore.getState().removeItem(item.key))
      localStorage.removeItem('shara-cart')
    }
  }, [isApproved])

  return (
    <main style={{ minHeight: '80vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '2rem' }}>
      <div style={{ maxWidth: '480px', width: '100%', textAlign: 'center' }}>
        {isApproved ? (
          <>
            <div style={{ width: '64px', height: '64px', border: '1px solid var(--gold)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 2rem', color: 'var(--gold)' }}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M5 13l4 4L19 7"/>
              </svg>
            </div>
            <p style={{ fontSize: '.68rem', letterSpacing: '.45em', textTransform: 'uppercase', color: 'var(--gold)', marginBottom: '1rem' }}>
              Pedido confirmado
            </p>
            <h1 style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: 'clamp(2rem,5vw,3rem)', fontWeight: 300, color: 'var(--navy)', lineHeight: 1.1, marginBottom: '1.5rem' }}>
              Gracias por tu <em style={{ fontStyle: 'italic', color: 'var(--olive)' }}>compra</em>
            </h1>
            <p style={{ fontSize: '.88rem', color: 'var(--muted)', lineHeight: 1.8, marginBottom: '.75rem' }}>
              Tu pedido ha sido recibido y está siendo procesado.
            </p>
            {ref && (
              <p style={{ fontSize: '.75rem', color: 'var(--muted-light)', marginBottom: '2rem', letterSpacing: '.1em' }}>
                Referencia: <span style={{ fontFamily: 'monospace', color: 'var(--navy)' }}>{ref}</span>
              </p>
            )}
            <p style={{ fontSize: '.85rem', color: 'var(--muted)', lineHeight: 1.8, marginBottom: '3rem' }}>
              Recibirás un correo de confirmación pronto. Puedes revisar el estado de tu pedido en{' '}
              <Link href="/cuenta" style={{ color: 'var(--navy)', borderBottom: '1px solid var(--gold)' }}>Mi cuenta</Link>.
            </p>
            <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
              <Link href="/cuenta" className="btn-secondary" style={{ padding: '.9rem 2rem', fontSize: '.7rem' }}>Ver mis pedidos</Link>
              <Link href="/catalogo" className="btn-primary" style={{ padding: '.9rem 2rem', fontSize: '.7rem' }}>Seguir comprando</Link>
            </div>
          </>
        ) : (
          <>
            <div style={{ width: '64px', height: '64px', border: '1px solid #c0392b', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 2rem', color: '#c0392b' }}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M18 6 6 18M6 6l12 12"/>
              </svg>
            </div>
            <p style={{ fontSize: '.68rem', letterSpacing: '.45em', textTransform: 'uppercase', color: '#c0392b', marginBottom: '1rem' }}>
              Pago no completado
            </p>
            <h1 style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: 'clamp(2rem,5vw,3rem)', fontWeight: 300, color: 'var(--navy)', lineHeight: 1.1, marginBottom: '1.5rem' }}>
              Algo salió <em style={{ fontStyle: 'italic' }}>mal</em>
            </h1>
            <p style={{ fontSize: '.88rem', color: 'var(--muted)', lineHeight: 1.8, marginBottom: '3rem' }}>
              {status === 'DECLINED' ? 'Tu pago fue rechazado. Verifica los datos de tu tarjeta.' : 'Ocurrió un problema. Por favor intenta nuevamente.'}
            </p>
            <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
              <Link href="/" className="btn-secondary" style={{ padding: '.9rem 2rem', fontSize: '.7rem' }}>Inicio</Link>
              <Link href="/checkout" className="btn-primary" style={{ padding: '.9rem 2rem', fontSize: '.7rem' }}>Intentar de nuevo</Link>
            </div>
          </>
        )}
      </div>
    </main>
  )
}

export default function ConfirmacionPage() {
  return <Suspense><Confirmacion /></Suspense>
}
