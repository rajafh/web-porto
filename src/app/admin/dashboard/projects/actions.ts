'use server'

import { createClient } from '@/lib/supabase/server'
import { revalidatePath } from 'next/cache'

export async function addProject(formData: FormData) {
  const supabase = await createClient()

  const title = formData.get('title') as string
  const description = formData.get('description') as string
  const image_url = formData.get('image_url') as string
  const demo_url = formData.get('demo_url') as string
  const repo_url = formData.get('repo_url') as string
  const tech_stack_str = formData.get('tech_stack') as string
  const tech_stack = tech_stack_str ? tech_stack_str.split(',').map(s => s.trim()) : []

  await supabase.from('projects').insert({
    title,
    description,
    image_url,
    demo_url,
    repo_url,
    tech_stack
  })

  revalidatePath('/', 'layout')
}

export async function deleteProject(id: string) {
  const supabase = await createClient()
  await supabase.from('projects').delete().eq('id', id)
  revalidatePath('/', 'layout')
}

export async function updateProject(id: string, formData: FormData) {
  const supabase = await createClient()

  const title = formData.get('title') as string
  const description = formData.get('description') as string
  const image_url = formData.get('image_url') as string
  const demo_url = formData.get('demo_url') as string
  const repo_url = formData.get('repo_url') as string
  const tech_stack_str = formData.get('tech_stack') as string
  const tech_stack = tech_stack_str ? tech_stack_str.split(',').map(s => s.trim()) : []

  await supabase.from('projects').update({
    title,
    description,
    image_url,
    demo_url,
    repo_url,
    tech_stack
  }).eq('id', id)

  revalidatePath('/', 'layout')
}
