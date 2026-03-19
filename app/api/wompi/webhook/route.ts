import { NextRequest, NextResponse } from 'next/server'
import crypto from 'crypto'
import { createAdminSupabaseClient } from '@/lib/supabase-server'

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    const { data, signature } = body

    if (!data || !signature) {
      return NextResponse.json({ error: 'Payload inválido' }, { status: 400 })
    }

    const integritySecret = process.env.WOMPI_INTEGRITY_SECRET!
    const transaction     = data.transaction

    // Wompi firma: id + status + amount_in_cents + secreto (sin created_at)
    const stringToSign = `${transaction.id}${transaction.status}${transaction.amount_in_cents}${integritySecret}`
    const expectedSignature = crypto
      .createHash('sha256')
      .update(stringToSign, 'utf8')
      .digest('hex')

    if (expectedSignature !== signature.checksum) {
      return NextResponse.json({ error: 'Firma inválida' }, { status: 401 })
    }

    if (transaction.status !== 'APPROVED') {
      return NextResponse.json({ received: true, action: 'ignorado' })
    }

    const reference    = transaction.reference
    const customerData = transaction.customer_data ?? {}
    const email        = customerData.email ?? transaction.customer_email ?? ''
    const fullName     = customerData.full_name ?? ''
    const telefono     = customerData.phone_number ?? ''
    const [nombre]     = fullName.split(' ')
    const total        = Math.round(transaction.amount_in_cents / 100)

    const supabase = createAdminSupabaseClient()

    const { data: userList } = await supabase.auth.admin.listUsers()
    const userId = userList?.users?.find(u => u.email === email)?.id ?? null

    const { data: existing } = await supabase
      .from('orders').select('id').eq('reference', reference).single()

    if (existing) {
      return NextResponse.json({ received: true, action: 'ya procesado' })
    }

    const { error: insertError } = await supabase.from('orders').insert({
      user_id: userId, reference, email,
      nombre: nombre ?? '', telefono,
      items: transaction.metadata?.items ?? [],
      subtotal: total, descuento: 0, envio: 0, total,
      estado: 'pendiente',
    })

    if (insertError) {
      return NextResponse.json({ error: insertError.message }, { status: 500 })
    }

    return NextResponse.json({ received: true, action: 'pedido guardado' })
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 })
  }
}
