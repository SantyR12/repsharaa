import { NextRequest, NextResponse } from 'next/server'
import { createServerClient } from '@supabase/ssr'

// CAMBIO: Se renombra la función de 'middleware' a 'proxy' 
// (o se exporta como default)
export async function proxy(req: NextRequest) {
  // Creamos la respuesta base
  let res = NextResponse.next({
    request: {
      headers: req.headers,
    },
  })

  const { pathname } = req.nextUrl

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll: () => req.cookies.getAll(),
        setAll: (cookiesToSet) => {
          cookiesToSet.forEach(({ name, value, options }) =>
            res.cookies.set(name, value, options)
          )
        },
      },
    }
  )

  // Importante: getUser() es necesario para validar la sesión de forma segura
  const { data: { user } } = await supabase.auth.getUser()

  const protectedPaths = ['/carrito', '/cuenta', '/checkout']
  const authPaths = ['/login', '/register']

  const isProtected = protectedPaths.some(p => pathname.startsWith(p))
  const isAuth = authPaths.some(p => pathname.startsWith(p))

  // Lógica de redirección
  if (isProtected && !user) {
    return NextResponse.redirect(new URL('/login', req.url))
  }
  
  if (isAuth && user) {
    return NextResponse.redirect(new URL('/cuenta', req.url))
  }

  return res
}

// El objeto config se mantiene igual para filtrar qué rutas interceptar
export const config = {
  matcher: ['/((?!_next/static|_next/image|favicon.ico|api/).*)'],
}