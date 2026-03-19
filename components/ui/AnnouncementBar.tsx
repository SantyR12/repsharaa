'use client'
import { usePathname } from 'next/navigation'

export default function AnnouncementBar() {
  const pathname = usePathname()
  if (pathname !== '/') return null
  return (
    <div className="announcement-bar">
      Envío gratis en pedidos superiores a $250.000 · Código:{' '}
      <strong>SHARA10</strong> para 10% de descuento
    </div>
  )
}
