import { NextRequest, NextResponse } from 'next/server'
import crypto from 'crypto'

export async function POST(req: NextRequest) {
  try {
    const { total, reference, customerData } = await req.json()

    const publicKey   = process.env.WOMPI_PUBLIC_KEY!
    const intSecret   = process.env.WOMPI_INTEGRITY_SECRET!
    const redirectUrl = `${process.env.NEXT_PUBLIC_SITE_URL}/checkout/confirmacion`

    const amountInCents = Math.round(total * 100)
    const currency      = 'COP'

    const sigString = `${reference}${amountInCents}${currency}${intSecret}`
    const signature = crypto.createHash('sha256').update(sigString, 'utf8').digest('hex')

    const params = new URLSearchParams({
      'public-key':           publicKey,
      currency,
      'amount-in-cents':      String(amountInCents),
      reference,
      'signature:integrity':  signature,
      'redirect-url':         redirectUrl,
      'customer-data:email':          customerData.email,
      'customer-data:full-name':      customerData.fullName,
      'customer-data:phone-number':   customerData.phone,
      'customer-data:phone-number-prefix': '+57',
    })

    const checkoutUrl = `https://checkout.wompi.co/p/?${params.toString()}`
    return NextResponse.json({ url: checkoutUrl })
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 })
  }
}
