'use server'

import { createClient } from '@/lib/supabase/server'
import { revalidatePath } from 'next/cache'

export async function addSkill(formData: FormData) {
  const supabase = await createClient()

  const name = formData.get('name') as string
  const category = formData.get('category') as string

  await supabase.from('skills').insert({
    name,
    category
  })

  revalidatePath('/', 'layout')
}

export async function deleteSkill(id: string) {
  const supabase = await createClient()
  await supabase.from('skills').delete().eq('id', id)
  revalidatePath('/', 'layout')
}
