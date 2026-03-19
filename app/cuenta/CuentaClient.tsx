'use client'
import { useState } from 'react'
import { createClient } from '@/lib/supabase'
import { formatPrice } from '@/lib/products'

interface Props { user: any; profile: any; orders: any[] }

export default function CuentaClient({ user, profile: initialProfile, orders }: Props) {
  const [tab,     setTab]     = useState<'perfil'|'pedidos'|'direccion'>('perfil')
  const [profile, setProfile] = useState(initialProfile ?? {})
  const [saving,  setSaving]  = useState(false)
  const [saved,   setSaved]   = useState(false)

  async function saveProfile() {
    setSaving(true)
    const supabase = createClient()
    await supabase.from('profiles').upsert({
      id: user.id,
      nombre:   profile.nombre   ?? '',
      apellido: profile.apellido ?? '',
      updated_at: new Date().toISOString(),
    })
    setSaving(false); setSaved(true)
    setTimeout(() => setSaved(false), 2000)
  }

  async function saveAddress() {
    setSaving(true)
    const supabase = createClient()
    await supabase.from('profiles').upsert({
      id: user.id,
      direccion_calle:          profile.direccion_calle          ?? '',
      direccion_ciudad:         profile.direccion_ciudad         ?? '',
      direccion_departamento:   profile.direccion_departamento   ?? '',
      direccion_codigo_postal:  profile.direccion_codigo_postal  ?? '',
      updated_at: new Date().toISOString(),
    })
    setSaving(false); setSaved(true)
    setTimeout(() => setSaved(false), 2000)
  }

  function update(field: string, value: string) {
    setProfile((p: any) => ({ ...p, [field]: value }))
  }

  const estadoColor: Record<string, string> = {
    pendiente: 'var(--gold)',
    enviado:   'var(--olive)',
    entregado: '#2ecc71',
    cancelado: '#c0392b',
  }

  return (
    <div className="cuenta-page">
      {/* Hero */}
      <div className="cuenta-hero">
        <div className="cuenta-hero-inner">
          <p className="eyebrow-gold">Mi cuenta</p>
          <h1 className="cuenta-heading">
            Hola, <em>{profile?.nombre ?? user.email?.split('@')[0]}</em>
          </h1>
          <p style={{ color: 'rgba(255,255,255,.5)', fontSize: '.85rem' }}>{user.email}</p>
        </div>
      </div>

      {/* Tabs */}
      <div className="cuenta-tabs">
        {(['perfil','pedidos','direccion'] as const).map(t => (
          <button key={t} className={`cuenta-tab ${tab === t ? 'active' : ''}`} onClick={() => setTab(t)}>
            {t === 'perfil' ? 'Mis datos' : t === 'pedidos' ? 'Pedidos' : 'Dirección'}
          </button>
        ))}
      </div>

      <div className="cuenta-content">
        {/* PERFIL */}
        {tab === 'perfil' && (
          <div className="cuenta-section">
            <h2 className="cuenta-section-title">Datos personales</h2>
            <div className="cuenta-form-grid">
              <div className="form-group">
                <label className="form-label">Nombre</label>
                <input className="form-input" value={profile?.nombre ?? ''}
                  onChange={e => update('nombre', e.target.value)} placeholder="Tu nombre" />
              </div>
              <div className="form-group">
                <label className="form-label">Apellido</label>
                <input className="form-input" value={profile?.apellido ?? ''}
                  onChange={e => update('apellido', e.target.value)} placeholder="Tu apellido" />
              </div>
              <div className="form-group" style={{ gridColumn: '1/-1' }}>
                <label className="form-label">Correo electrónico</label>
                <input className="form-input" value={user.email} disabled style={{ opacity: .6 }} />
              </div>
            </div>
            <div style={{ display: 'flex', gap: '1rem', alignItems: 'center', marginTop: '1.5rem', flexWrap: 'wrap' }}>
              <button className="btn-primary" onClick={saveProfile} disabled={saving} style={{ padding: '.9rem 2rem', fontSize: '.72rem' }}>
                {saving ? 'Guardando...' : 'Guardar cambios'}
              </button>
              {saved && <span style={{ color: 'var(--olive)', fontSize: '.78rem' }}>✓ Cambios guardados</span>}
              <form method="POST" action="/api/logout" style={{ marginLeft: 'auto' }}
                onSubmit={() => localStorage.removeItem('shara-cart')}>
                <button type="submit" style={{ background: 'none', border: '1px solid var(--border)', padding: '.8rem 1.5rem', fontSize: '.7rem', letterSpacing: '.2em', textTransform: 'uppercase', color: 'var(--muted)', cursor: 'auto' }}>
                  Cerrar sesión
                </button>
              </form>
            </div>
          </div>
        )}

        {/* PEDIDOS */}
        {tab === 'pedidos' && (
          <div className="cuenta-section">
            <h2 className="cuenta-section-title">Mis pedidos</h2>
            {orders.length === 0 ? (
              <div style={{ textAlign: 'center', padding: '3rem', color: 'var(--muted)' }}>
                <p style={{ fontSize: '2rem', marginBottom: '1rem' }}>◈</p>
                <p>No tienes pedidos aún.</p>
              </div>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                {orders.map((order: any) => (
                  <div key={order.id} className="order-card">
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '.5rem' }}>
                      <div>
                        <p style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: '1.1rem', color: 'var(--navy)', marginBottom: '.25rem' }}>
                          {order.reference}
                        </p>
                        <p style={{ fontSize: '.72rem', color: 'var(--muted-light)', letterSpacing: '.1em' }}>
                          {new Date(order.created_at).toLocaleDateString('es-CO', { year: 'numeric', month: 'long', day: 'numeric' })}
                        </p>
                      </div>
                      <div style={{ textAlign: 'right' }}>
                        <p style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: '1.2rem', color: 'var(--navy)' }}>
                          {formatPrice(order.total)}
                        </p>
                        <span style={{ fontSize: '.68rem', letterSpacing: '.2em', textTransform: 'uppercase', color: estadoColor[order.estado] ?? 'var(--muted)' }}>
                          {order.estado}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* DIRECCIÓN */}
        {tab === 'direccion' && (
          <div className="cuenta-section">
            <h2 className="cuenta-section-title">Dirección de envío</h2>
            <div className="cuenta-form-grid">
              <div className="form-group" style={{ gridColumn: '1/-1' }}>
                <label className="form-label">Dirección / Calle</label>
                <input className="form-input" value={profile?.direccion_calle ?? ''}
                  onChange={e => update('direccion_calle', e.target.value)} placeholder="Calle 123 #45-67" />
              </div>
              <div className="form-group">
                <label className="form-label">Ciudad</label>
                <input className="form-input" value={profile?.direccion_ciudad ?? ''}
                  onChange={e => update('direccion_ciudad', e.target.value)} placeholder="Bogotá" />
              </div>
              <div className="form-group">
                <label className="form-label">Departamento</label>
                <input className="form-input" value={profile?.direccion_departamento ?? ''}
                  onChange={e => update('direccion_departamento', e.target.value)} placeholder="Cundinamarca" />
              </div>
              <div className="form-group">
                <label className="form-label">Código postal</label>
                <input className="form-input" value={profile?.direccion_codigo_postal ?? ''}
                  onChange={e => update('direccion_codigo_postal', e.target.value)} placeholder="110111" />
              </div>
            </div>
            <div style={{ display: 'flex', gap: '1rem', alignItems: 'center', marginTop: '1.5rem' }}>
              <button className="btn-primary" onClick={saveAddress} disabled={saving} style={{ padding: '.9rem 2rem', fontSize: '.72rem' }}>
                {saving ? 'Guardando...' : 'Guardar dirección'}
              </button>
              {saved && <span style={{ color: 'var(--olive)', fontSize: '.78rem' }}>✓ Dirección guardada</span>}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
