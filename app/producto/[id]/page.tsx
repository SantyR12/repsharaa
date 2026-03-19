import { getProductById, products, formatPrice } from '@/lib/products'
import { notFound } from 'next/navigation'
import AddToCartPanel from '@/components/product/AddToCartPanel'
import Link from 'next/link'
import Image from 'next/image'

export function generateStaticParams() {
  return products.map(p => ({ id: p.id }))
}

export default async function ProductoPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const product = getProductById(id)
  if (!product) notFound()

  return (
    <div className="product-detail-grid">
      {/* Galería */}
      <div className="product-gallery">
        <div className="main-image">
          <div className="main-img-fill" style={{ position: 'relative' }}>
            <Image
              src={product.images[0]}
              alt={product.name}
              fill
              style={{ objectFit: 'cover' }}
              sizes="50vw"
              priority
            />
          </div>
        </div>
        <div className="thumbnails">
          {product.images.map((img, i) => (
            <div key={i} className={`thumb ${i === 0 ? 'active' : ''}`} style={{ position: 'relative', overflow: 'hidden' }}>
              <Image src={img} alt={`${product.name} ${i + 1}`} fill style={{ objectFit: 'cover' }} sizes="72px" />
            </div>
          ))}
        </div>
      </div>

      {/* Info */}
      <div className="product-info-panel">
        <nav className="breadcrumb">
          <Link href="/">Inicio</Link>
          <span className="sep">›</span>
          <Link href="/catalogo">Colección</Link>
          <span className="sep">›</span>
          <span>{product.name}</span>
        </nav>

        <p className="detail-category">{product.type}</p>
        <h1 className="detail-name">{product.name}</h1>

        <div className="detail-price-row">
          {product.originalPrice && (
            <span className="detail-price-orig">{formatPrice(product.originalPrice)}</span>
          )}
          <span className="detail-price">{formatPrice(product.price)}</span>
          {product.badge && (
            <span className={`product-badge ${product.badge === 'Oferta' ? 'sale' : product.badge === 'Nuevo' ? 'new' : ''}`}>
              {product.badge}
            </span>
          )}
        </div>

        <div className="divider" />
        <p style={{ fontSize: '.9rem', color: 'var(--muted)', lineHeight: 1.8, marginBottom: '1.5rem' }}>
          {product.description}
        </p>
        <div className="divider" />

        <AddToCartPanel product={product} />

        <div className="accordion" style={{ marginTop: '2rem' }}>
          {[
            { title: 'Material', content: product.material },
            { title: 'Cuidados', content: product.care.join(' · ') },
            { title: 'Envío y devoluciones', content: 'Envío gratis en pedidos mayores a $250.000. Devoluciones aceptadas dentro de los 15 días siguientes a la entrega.' },
          ].map(item => (
            <details key={item.title} className="accordion-item">
              <summary className="accordion-header" style={{ cursor: 'auto', listStyle: 'none', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                {item.title} <span className="acc-icon">+</span>
              </summary>
              <div className="accordion-body-inner" style={{ paddingTop: '1rem' }}>
                {item.content}
              </div>
            </details>
          ))}
        </div>
      </div>
    </div>
  )
}
