import Link from 'next/link'
import Image from 'next/image'
import { products, formatPrice } from '@/lib/products'

export default function HomePage() {
  const featured = products.slice(0, 4)

  return (
    <>
      {/* HERO */}
      <section className="hero-grid">
        <div className="hero-text">
          <p className="eyebrow"><span className="eyebrow-line" />Nueva Colección 2026</p>
          <h1 className="hero-heading">El Arte de<br />Vestir con<br /><em>Intención</em></h1>
          <p className="hero-desc">Prendas diseñadas para quienes entienden que la verdadera elegancia no grita. Materiales nobles, cortes atemporales, presencia innegable.</p>
          <div className="hero-actions">
            <Link href="/catalogo" className="btn-primary">Explorar Colección →</Link>
            <Link href="/catalogo?cat=new" className="btn-secondary">Novedades</Link>
          </div>
        </div>
        <div className="hero-image">
          <Image
            src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=1200&q=85"
            alt="Shara Shop — Old Money Collection"
            fill
            style={{ objectFit: 'cover' }}
            priority
          />
          <div className="hero-badge">
            <p className="hero-badge-title">Cachemira Italiana</p>
            <p className="hero-badge-sub">Colección Invierno 2026</p>
          </div>
        </div>
      </section>

      {/* MARQUEE */}
      <div className="marquee-wrap">
        <div className="marquee-track">
          {['Old Money Aesthetic','Elegancia Atemporal','Lujo Discreto','Moda Consciente','Calidad Premium'].map((t, i) => (
            <span key={i} className="marquee-item">{t}<span className="marquee-dot">·</span></span>
          ))}
          {['Old Money Aesthetic','Elegancia Atemporal','Lujo Discreto','Moda Consciente','Calidad Premium'].map((t, i) => (
            <span key={`b${i}`} className="marquee-item">{t}<span className="marquee-dot">·</span></span>
          ))}
        </div>
      </div>

      {/* CATEGORÍAS */}
      <section className="section-pad">
        <div className="section-header">
          <div>
            <p className="eyebrow" style={{ marginBottom: '.5rem' }}><span className="eyebrow-line" />Explorar</p>
            <h2 className="section-title">Por Categoría</h2>
          </div>
          <Link href="/catalogo" className="section-link">Ver todo →</Link>
        </div>
        <div className="categories-grid">
          {[
            { href: '/catalogo?cat=mujer',  label: 'Mujer',     sub: '4 prendas', img: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=800&q=80' },
            { href: '/catalogo?cat=hombre', label: 'Hombre',    sub: '3 prendas', img: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=800&q=80' },
            { href: '/catalogo?cat=new',    label: 'Novedades', sub: '2 prendas', img: 'https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=800&q=80' },
          ].map(cat => (
            <Link key={cat.href} href={cat.href} className="category-card" style={{ position: 'relative' }}>
              <Image src={cat.img} alt={cat.label} fill style={{ objectFit: 'cover', transition: 'transform .7s cubic-bezier(.25,.46,.45,.94)' }} sizes="33vw" />
              <div className="category-overlay">
                <div>
                  <p className="cat-name">{cat.label}</p>
                  <p className="cat-count">{cat.sub}</p>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* PRODUCTOS DESTACADOS */}
      <section className="section-pad bg-cream">
        <div className="section-header">
          <div>
            <p className="eyebrow" style={{ marginBottom: '.5rem' }}><span className="eyebrow-line" />Selección</p>
            <h2 className="section-title">Piezas Destacadas</h2>
          </div>
          <Link href="/catalogo" className="section-link">Ver colección →</Link>
        </div>
        <div className="products-grid-4">
          {featured.map(p => (
            <Link key={p.id} href={`/producto/${p.id}`} className="product-card">
              <div className="product-img-wrap" style={{ position: 'relative' }}>
                <Image src={p.images[0]} alt={p.name} fill style={{ objectFit: 'cover', transition: 'transform .6s cubic-bezier(.25,.46,.45,.94)' }} sizes="25vw" />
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
      </section>

      {/* FILOSOFÍA */}
      <section className="philosophy-grid">
        <div className="philosophy-img" style={{ position: 'relative' }}>
          <Image
            src="https://images.unsplash.com/photo-1558171813-2f19b92c0c1f?w=800&q=80"
            alt="Shara Shop filosofía"
            fill
            style={{ objectFit: 'cover', opacity: 0.4 }}
            sizes="50vw"
          />
          <span className="philosophy-mono" style={{ position: 'relative', zIndex: 1 }}>S</span>
        </div>
        <div className="philosophy-text">
          <p className="eyebrow-gold">Nuestra filosofía</p>
          <h2 className="philosophy-heading">Menos piezas,<br /><em>más significado</em></h2>
          <p className="philosophy-p">En Shara Shop creemos que un guardarropa bien construido no necesita docenas de opciones. Necesita las piezas correctas: atemporales, bien confeccionadas, con presencia propia.</p>
          <p className="philosophy-p mt-4">Cada prenda es seleccionada con criterio, pensada para durar más de una temporada y llevada por quienes valoran la calidad sobre la cantidad.</p>
        </div>
      </section>
    </>
  )
}
