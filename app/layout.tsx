import type { Metadata } from 'next'
import '../styles/globals.css'
import Header          from '@/components/layout/Header'
import CartDrawer      from '@/components/cart/CartDrawer'
import CustomCursor    from '@/components/ui/CustomCursor'
import Toast           from '@/components/ui/Toast'
import AnnouncementBar from '@/components/ui/AnnouncementBar'

export const metadata: Metadata = {
  title:       'Shara Shop — Old Money Collection',
  description: 'Prendas de lujo discreto. Elegancia atemporal para quienes comprenden que el verdadero lujo no necesita etiquetas.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body>
        <CustomCursor />
        <Toast />
        <AnnouncementBar />
        <Header />
        <CartDrawer />
        <main>{children}</main>
      </body>
    </html>
  )
}
