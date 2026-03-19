'use client'
import { useEffect, useState } from 'react'
import Link            from 'next/link'
import { usePathname } from 'next/navigation'
import { useCartStore } from '@/lib/cartStore'
import SearchOverlay    from '@/components/SearchOverlay'

export default function Header() {
  const pathname = usePathname()
  const { openCart, totalItems } = useCartStore()
  const [count,      setCount]      = useState(0)
  const [searchOpen, setSearchOpen] = useState(false)
  const [menuOpen,   setMenuOpen]   = useState(false)

  useEffect(() => {
    setCount(totalItems())
    const unsub = useCartStore.subscribe(() => {
      setCount(useCartStore.getState().totalItems())
    })
    return unsub
  }, [])

  useEffect(() => { setMenuOpen(false) }, [pathname])

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [menuOpen])

  const navLinks = [
    { href: '/',                    label: 'Inicio'    },
    { href: '/catalogo',            label: 'Colección' },
    { href: '/catalogo?cat=mujer',  label: 'Mujer'     },
    { href: '/catalogo?cat=hombre', label: 'Hombre'    },
    { href: '/catalogo?cat=new',    label: 'Novedades' },
  ]

  return (
    <>
      <header className="site-header">
        <div className="header-inner">
          <Link href="/" className="logo">Shara <em>Shop</em></Link>

          <nav className="main-nav">
            {navLinks.map(link => (
              <Link key={link.href} href={link.href}
                className={`nav-link ${pathname === link.href ? 'active' : ''}`}>
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="header-actions">
            <button className="icon-btn" aria-label="Buscar" onClick={() => setSearchOpen(true)}>
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>
              </svg>
            </button>
            <Link href="/cuenta" className="icon-btn" aria-label="Mi cuenta">
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
                <circle cx="12" cy="7" r="4"/>
              </svg>
            </Link>
            <button className="icon-btn cart-icon-btn" onClick={openCart} aria-label="Carrito">
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/>
                <line x1="3" y1="6" x2="21" y2="6"/>
                <path d="M16 10a4 4 0 0 1-8 0"/>
              </svg>
              {count > 0 && <span className="cart-badge">{count}</span>}
            </button>
            <button className="icon-btn hamburger-btn" aria-label="Menú" onClick={() => setMenuOpen(o => !o)}>
              {menuOpen ? (
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M18 6 6 18M6 6l12 12"/>
                </svg>
              ) : (
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <line x1="3" y1="6" x2="21" y2="6"/>
                  <line x1="3" y1="12" x2="21" y2="12"/>
                  <line x1="3" y1="18" x2="21" y2="18"/>
                </svg>
              )}
            </button>
          </div>
        </div>
      </header>

      <div className={`mobile-menu-overlay ${menuOpen ? 'open' : ''}`} onClick={() => setMenuOpen(false)} />
      <div className={`mobile-menu ${menuOpen ? 'open' : ''}`}>
        <nav className="mobile-nav">
          {navLinks.map((link, i) => (
            <Link key={link.href} href={link.href}
              className={`mobile-nav-link ${pathname === link.href ? 'active' : ''}`}
              style={{ animationDelay: `${i * 60}ms` }}>
              {link.label}
            </Link>
          ))}
        </nav>
        <div className="mobile-menu-divider" />
        <div className="mobile-menu-actions">
          <Link href="/cuenta" className="mobile-action-link" onClick={() => setMenuOpen(false)}>
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>
            </svg>
            Mi cuenta
          </Link>
          <Link href="/carrito" className="mobile-action-link" onClick={() => setMenuOpen(false)}>
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/>
              <line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/>
            </svg>
            Carrito {count > 0 && `(${count})`}
          </Link>
        </div>
        <div className="mobile-menu-footer">
          <span>Shara <em>Shop</em></span><span>✦</span><span>Moda atemporal</span>
        </div>
      </div>

      <SearchOverlay isOpen={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  )
}
