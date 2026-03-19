'use client'
import { useState } from 'react'
import Link from 'next/link'
import { createClient } from '@/lib/supabase'

export default function LoginPage() {
  const [email,    setEmail]    = useState('')
  const [password, setPassword] = useState('')
  const [error,    setError]    = useState('')
  const [loading,  setLoading]  = useState(false)

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true); setError('')
    const supabase = createClient()
    const { error: err } = await supabase.auth.signInWithPassword({ email, password })
    if (err) { setError(err.message); setLoading(false) }
    else window.location.href = '/cuenta'
  }

  return (
    <div className="auth-grid">
      <div className="auth-left">
        <div className="auth-left-inner">
          <p className="auth-brand">Shara <em>Shop</em></p>
          <blockquote className="auth-quote">
            "Style is a way to say who you are without having to speak."
            <cite>— Rachel Zoe</cite>
          </blockquote>
        </div>
      </div>
      <div className="auth-right">
        <div className="auth-form-wrap">
          <p className="eyebrow" style={{ marginBottom: '1rem' }}><span className="eyebrow-line" />Bienvenido de vuelta</p>
          <h1 className="auth-title">Iniciar <em>sesión</em></h1>

          <form onSubmit={handleSubmit} className="auth-form">
            <div className="form-group">
              <label className="form-label">Correo electrónico</label>
              <input className="form-input" type="email" value={email}
                onChange={e => setEmail(e.target.value)} required placeholder="tu@correo.com" />
            </div>
            <div className="form-group">
              <label className="form-label">Contraseña</label>
              <input className="form-input" type="password" value={password}
                onChange={e => setPassword(e.target.value)} required placeholder="••••••••" />
            </div>
            {error && <p className="form-error">{error}</p>}
            <button type="submit" className="btn-primary" style={{ width: '100%', justifyContent: 'center' }} disabled={loading}>
              {loading ? 'Ingresando...' : 'Ingresar →'}
            </button>
          </form>

          <p className="auth-switch">
            ¿No tienes cuenta? <Link href="/register">Regístrate aquí</Link>
          </p>
        </div>
      </div>
    </div>
  )
}
