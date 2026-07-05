import { createClient } from '@/lib/supabase/server'
import { addSkill, deleteSkill } from './actions'

export default async function SkillsAdminPage() {
  const supabase = await createClient()
  const { data: skills } = await supabase.from('skills').select('*').order('name', { ascending: true })

  return (
    <div>
      <h1 style={{ marginBottom: '2rem' }}>Kelola Keahlian</h1>
      
      <div style={{ display: 'flex', gap: '2rem', flexWrap: 'wrap', alignItems: 'flex-start' }}>
        {/* Form Add */}
        <form action={addSkill} className="n-card" style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', flex: '1', minWidth: '300px' }}>
          <h2>Tambah Keahlian</h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            <label htmlFor="name" style={{ fontWeight: 'bold' }}>Nama Keahlian</label>
            <input id="name" name="name" type="text" required style={{ padding: '0.75rem', border: '3px solid var(--border-color)', borderRadius: '4px' }} />
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            <label htmlFor="category" style={{ fontWeight: 'bold' }}>Kategori (Opsional)</label>
            <input id="category" name="category" type="text" placeholder="Frontend, Backend, Design..." style={{ padding: '0.75rem', border: '3px solid var(--border-color)', borderRadius: '4px' }} />
          </div>
          <button type="submit" className="n-button" style={{ marginTop: '1rem' }}>Tambah</button>
        </form>

        {/* List Skills */}
        <div style={{ flex: '1.5', minWidth: '300px', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <h2>Daftar Keahlian</h2>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem' }}>
            {skills?.map(skill => (
              <div key={skill.id} className="n-card" style={{ display: 'flex', alignItems: 'center', gap: '1rem', padding: '0.5rem 1rem' }}>
                <div>
                  <strong>{skill.name}</strong>
                  {skill.category && <div style={{ fontSize: '0.8rem', color: '#666' }}>{skill.category}</div>}
                </div>
                <form action={async () => {
                  'use server'
                  await deleteSkill(skill.id)
                }}>
                  <button type="submit" className="n-button" style={{ backgroundColor: '#ffcdd2', padding: '0.25rem 0.5rem', fontSize: '0.8rem', marginLeft: '1rem' }}>X</button>
                </form>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
