import Link from 'next/link'

export default function NotFound() {
  return (
    <main style={{ minHeight: '85vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '2rem', background: 'var(--warm-white)' }}>
      <div style={{ textAlign: 'center', maxWidth: '520px' }}>

        {/* Número decorativo */}
        <p style={{
          fontFamily: "'Cormorant Garamond', serif",
          fontSize: 'clamp(6rem, 15vw, 12rem)',
          fontWeight: 300,
          color: 'var(--border)',
          lineHeight: 1,
          letterSpacing: '-.05em',
          marginBottom: '0',
          userSelect: 'none',
        }}>
          404
        </p>

        <p style={{ fontSize: '.68rem', letterSpacing: '.45em', textTransform: 'uppercase', color: 'var(--gold)', marginBottom: '1.5rem' }}>
          Página no encontrada
        </p>

        <h1 style={{
          fontFamily: "'Cormorant Garamond', serif",
          fontSize: 'clamp(1.8rem, 4vw, 2.8rem)',
          fontWeight: 300,
          color: 'var(--navy)',
          lineHeight: 1.2,
          marginBottom: '1.25rem',
        }}>
          Esta pieza no está<br />en nuestra <em style={{ fontStyle: 'italic', color: 'var(--olive)' }}>colección</em>
        </h1>

        <p style={{ fontSize: '.9rem', color: 'var(--muted)', lineHeight: 1.8, marginBottom: '3rem', maxWidth: '380px', margin: '0 auto 3rem' }}>
          La página que buscas no existe o fue movida. Pero hay muchas prendas hermosas esperándote en nuestra colección.
        </p>

        <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
          <Link href="/" className="btn-secondary" style={{ padding: '.9rem 2rem', fontSize: '.7rem' }}>
            Ir al inicio
          </Link>
          <Link href="/catalogo" className="btn-primary" style={{ padding: '.9rem 2rem', fontSize: '.7rem' }}>
            Ver colección →
          </Link>
        </div>

        {/* Detalle decorativo */}
        <div style={{ marginTop: '4rem', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '1rem' }}>
          <span style={{ display: 'block', width: '40px', height: '1px', background: 'var(--border)' }} />
          <span style={{ fontSize: '.72rem', letterSpacing: '.3em', textTransform: 'uppercase', color: 'var(--muted-light)' }}>Shara Shop</span>
          <span style={{ display: 'block', width: '40px', height: '1px', background: 'var(--border)' }} />
        </div>

      </div>
    </main>
  )
}
