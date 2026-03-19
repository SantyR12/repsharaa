'use client'
import { useState } from 'react'
import Link from 'next/link'
import { createClient } from '@/lib/supabase'

export default function RegisterPage() {
  const [email,    setEmail]    = useState('')
  const [password, setPassword] = useState('')
  const [confirm,  setConfirm]  = useState('')
  const [error,    setError]    = useState('')
  const [loading,  setLoading]  = useState(false)
  const [done,     setDone]     = useState(false)

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (password !== confirm) { setError('Las contraseñas no coinciden'); return }
    if (password.length < 6)  { setError('La contraseña debe tener al menos 6 caracteres'); return }
    setLoading(true); setError('')
    const supabase = createClient()
    const { error: err } = await supabase.auth.signUp({ email, password })
    if (err) { setError(err.message); setLoading(false) }
    else setDone(true)
  }

  if (done) return (
    <div className="auth-grid">
      <div className="auth-left" style={{ background: 'var(--olive)' }}>
        <div className="auth-left-inner">
          <p className="auth-brand">Shara <em>Shop</em></p>
        </div>
      </div>
      <div className="auth-right">
        <div className="auth-form-wrap" style={{ textAlign: 'center' }}>
          <div style={{ fontSize: '2rem', marginBottom: '1.5rem' }}>✦</div>
          <h1 className="auth-title">¡Bienvenida<em>!</em></h1>
          <p style={{ color: 'var(--muted)', lineHeight: 1.8, marginBottom: '2rem' }}>
            Revisa tu correo <strong>{email}</strong> y haz clic en el enlace de confirmación para activar tu cuenta.
          </p>
          <Link href="/login" className="btn-primary" style={{ display: 'inline-flex' }}>Ir al login →</Link>
        </div>
      </div>
    </div>
  )

  return (
    <div className="auth-grid">
      <div className="auth-left" style={{ background: 'var(--navy)' }}>
        <div className="auth-left-inner">
          <p className="auth-brand">Shara <em>Shop</em></p>
          <div className="auth-benefits">
            {[
              { icon: '◈', text: 'Envío gratis desde $250.000' },
              { icon: '↩', text: 'Devoluciones sin complicaciones' },
              { icon: '⟡', text: 'Pago 100% seguro con Wompi' },
              { icon: '✦', text: 'Colecciones exclusivas' },
            ].map((b, i) => (
              <div key={i} className="auth-benefit">
                <span className="auth-benefit-icon">{b.icon}</span>
                <span>{b.text}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="auth-right">
        <div className="auth-form-wrap">
          <p className="eyebrow" style={{ marginBottom: '1rem' }}><span className="eyebrow-line" />Nueva cuenta</p>
          <h1 className="auth-title">Crear <em>cuenta</em></h1>

          <form onSubmit={handleSubmit} className="auth-form">
            <div className="form-group">
              <label className="form-label">Correo electrónico</label>
              <input className="form-input" type="email" value={email}
                onChange={e => setEmail(e.target.value)} required placeholder="tu@correo.com" />
            </div>
            <div className="form-group">
              <label className="form-label">Contraseña</label>
              <input className="form-input" type="password" value={password}
                onChange={e => setPassword(e.target.value)} required placeholder="Mínimo 6 caracteres" />
            </div>
            <div className="form-group">
              <label className="form-label">Confirmar contraseña</label>
              <input className="form-input" type="password" value={confirm}
                onChange={e => setConfirm(e.target.value)} required placeholder="Repite tu contraseña" />
            </div>
            {error && <p className="form-error">{error}</p>}
            <button type="submit" className="btn-primary" style={{ width: '100%', justifyContent: 'center' }} disabled={loading}>
              {loading ? 'Creando cuenta...' : 'Crear cuenta →'}
            </button>
          </form>
          <p className="auth-switch">
            ¿Ya tienes cuenta? <Link href="/login">Inicia sesión</Link>
          </p>
        </div>
      </div>
    </div>
  )
}
