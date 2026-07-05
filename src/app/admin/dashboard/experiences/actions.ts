'use server'

import { createClient } from '@/lib/supabase/server'
import { revalidatePath } from 'next/cache'

export async function addExperience(formData: FormData) {
  const supabase = await createClient()

  const company_name = formData.get('company_name') as string
  const position = formData.get('position') as string
  const start_date = formData.get('start_date') as string
  const end_date = formData.get('end_date') as string
  const description = formData.get('description') as string
  const is_current = formData.get('is_current') === 'on'

  await supabase.from('experiences').insert({
    company_name,
    position,
    start_date,
    end_date: is_current ? null : (end_date || null),
    description,
    is_current
  })

  revalidatePath('/', 'layout')
}

export async function deleteExperience(id: string) {
  const supabase = await createClient()
  await supabase.from('experiences').delete().eq('id', id)
  revalidatePath('/', 'layout')
}

export async function updateExperience(id: string, formData: FormData) {
  const supabase = await createClient()

  const company_name = formData.get('company_name') as string
  const position = formData.get('position') as string
  const start_date = formData.get('start_date') as string
  const end_date = formData.get('end_date') as string
  const description = formData.get('description') as string
  const is_current = formData.get('is_current') === 'on'

  await supabase.from('experiences').update({
    company_name,
    position,
    start_date,
    end_date: is_current ? null : (end_date || null),
    description,
    is_current
  }).eq('id', id)

  revalidatePath('/', 'layout')
}
