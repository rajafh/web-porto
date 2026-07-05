'use server'

import { createClient } from '@/lib/supabase/server'
import { revalidatePath } from 'next/cache'

export async function updateProfile(formData: FormData) {
  const supabase = await createClient()

  const name = formData.get('name') as string
  const role_title = formData.get('role_title') as string
  const bio = formData.get('bio') as string
  const avatar_url = formData.get('avatar_url') as string
  const github_url = formData.get('github_url') as string
  const linkedin_url = formData.get('linkedin_url') as string
  const resume_url = formData.get('resume_url') as string

  const { data: { user } } = await supabase.auth.getUser()
  if (!user) throw new Error('Not authenticated')

  // Check if profile exists
  const { data: existing } = await supabase.from('profile').select('id').eq('id', user.id).single()

  if (existing) {
    await supabase.from('profile').update({
      name, role_title, bio, avatar_url, github_url, linkedin_url, resume_url
    }).eq('id', user.id)
  } else {
    await supabase.from('profile').insert({
      id: user.id, name, role_title, bio, avatar_url, github_url, linkedin_url, resume_url
    })
  }

  revalidatePath('/', 'layout')
}
