import { Suspense } from 'react'
import CatalogoContent from './CatalogoContent'

export default function CatalogoPage() {
  return <Suspense fallback={<div style={{ padding: '4rem', textAlign: 'center' }}>Cargando...</div>}>
    <CatalogoContent />
  </Suspense>
}
