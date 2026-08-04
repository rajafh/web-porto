import { createClient } from '@/lib/supabase/server'
import { updateProfile } from './actions'

export default async function ProfileAdminPage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  const { data: profile } = await supabase.from('profile').select('*').eq('id', user?.id).single()

  return (
    <div>
      <h1 style={{ marginBottom: '2rem' }}>Edit Profil</h1>
      <form action={updateProfile} className="n-card" style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', maxWidth: '600px' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
          <label htmlFor="name" style={{ fontWeight: 'bold' }}>Nama</label>
          <input id="name" name="name" type="text" defaultValue={profile?.name || ''} required style={{ padding: '0.75rem', border: '3px solid var(--border-color)', borderRadius: '4px' }} />
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
          <label htmlFor="role_title" style={{ fontWeight: 'bold' }}>Role / Posisi</label>
          <input id="role_title" name="role_title" type="text" defaultValue={profile?.role_title || ''} required style={{ padding: '0.75rem', border: '3px solid var(--border-color)', borderRadius: '4px' }} />
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
          <label htmlFor="bio" style={{ fontWeight: 'bold' }}>Bio Singkat</label>
          <textarea id="bio" name="bio" rows={4} defaultValue={profile?.bio || ''} style={{ padding: '0.75rem', border: '3px solid var(--border-color)', borderRadius: '4px' }} />
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
          <label htmlFor="avatar_url" style={{ fontWeight: 'bold' }}>URL Foto Profil</label>
          <input id="avatar_url" name="avatar_url" type="url" defaultValue={profile?.avatar_url || 'https://media.licdn.com/dms/image/v2/D5603AQFYn-aSlOo9yw/profile-displayphoto-crop_800_800/B56Z8gc5e9GcAI-/0/1782955879466?e=1787184000&v=beta&t=q3vr_DqxvirlyXpY6zbGGQtsM1yMcQ1biZVAO_vVppI'} style={{ padding: '0.75rem', border: '3px solid var(--border-color)', borderRadius: '4px' }} />
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
          <label htmlFor="github_url" style={{ fontWeight: 'bold' }}>URL GitHub</label>
          <input id="github_url" name="github_url" type="url" defaultValue={profile?.github_url || ''} style={{ padding: '0.75rem', border: '3px solid var(--border-color)', borderRadius: '4px' }} />
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
          <label htmlFor="linkedin_url" style={{ fontWeight: 'bold' }}>URL LinkedIn</label>
          <input id="linkedin_url" name="linkedin_url" type="url" defaultValue={profile?.linkedin_url || ''} style={{ padding: '0.75rem', border: '3px solid var(--border-color)', borderRadius: '4px' }} />
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
          <label htmlFor="resume_url" style={{ fontWeight: 'bold' }}>URL Resume/CV</label>
          <input id="resume_url" name="resume_url" type="url" defaultValue={profile?.resume_url || ''} style={{ padding: '0.75rem', border: '3px solid var(--border-color)', borderRadius: '4px' }} />
        </div>
        <button type="submit" className="n-button" style={{ marginTop: '1rem' }}>Simpan Profil</button>
      </form>
    </div>
  )
}
