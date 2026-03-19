import { createServerSupabaseClient } from '@/lib/supabase-server'
import { redirect } from 'next/navigation'
import CuentaClient from './CuentaClient'

export default async function CuentaPage() {
  const supabase = await createServerSupabaseClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) redirect('/login')

  const { data: profile } = await supabase
    .from('profiles').select('*').eq('id', user.id).single()

  const { data: orders } = await supabase
    .from('orders').select('*').eq('user_id', user.id).order('created_at', { ascending: false })

  return <CuentaClient user={user} profile={profile} orders={orders ?? []} />
}
