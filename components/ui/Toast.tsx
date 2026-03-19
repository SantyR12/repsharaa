'use client'
import { useEffect, useState } from 'react'

let showToastFn: ((msg: string) => void) | null = null
export function showToast(msg: string) { showToastFn?.(msg) }

export default function Toast() {
  const [message, setMessage] = useState('')
  const [visible, setVisible]  = useState(false)

  useEffect(() => {
    showToastFn = (msg: string) => {
      setMessage(msg)
      setVisible(true)
      setTimeout(() => setVisible(false), 2500)
    }
    return () => { showToastFn = null }
  }, [])

  return (
    <div className={`toast ${visible ? 'show' : ''}`}>
      {message}
    </div>
  )
}
