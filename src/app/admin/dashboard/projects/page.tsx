import { createClient } from '@/lib/supabase/server'
import { addProject, deleteProject, updateProject } from './actions'
import Link from 'next/link'

export default async function ProjectsAdminPage(props: { searchParams: Promise<{ edit?: string }> | { edit?: string } }) {
  const supabase = await createClient()
  const { data: projects } = await supabase.from('projects').select('*').order('created_at', { ascending: false })
  
  const searchParams = await props.searchParams;
  const editId = searchParams?.edit;
  const editItem = editId ? projects?.find(p => p.id === editId) : null;

  return (
    <div>
      <h1 style={{ marginBottom: '2rem' }}>Kelola Proyek</h1>
      
      <div style={{ display: 'flex', gap: '2rem', flexWrap: 'wrap', alignItems: 'flex-start' }}>
        {/* Form Add / Edit */}
        <form action={editItem ? updateProject.bind(null, editItem.id) : addProject} className="n-card" style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', flex: '1', minWidth: '300px' }}>
          <h2>{editItem ? 'Edit Proyek' : 'Tambah Proyek'}</h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            <label htmlFor="title" style={{ fontWeight: 'bold' }}>Judul Proyek</label>
            <input id="title" name="title" type="text" defaultValue={editItem?.title || ''} required style={{ padding: '0.75rem', border: '3px solid var(--border-color)', borderRadius: '4px' }} />
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            <label htmlFor="description" style={{ fontWeight: 'bold' }}>Deskripsi</label>
            <textarea id="description" name="description" rows={3} defaultValue={editItem?.description || ''} required style={{ padding: '0.75rem', border: '3px solid var(--border-color)', borderRadius: '4px' }}></textarea>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            <label htmlFor="image_url" style={{ fontWeight: 'bold' }}>URL Gambar</label>
            <input id="image_url" name="image_url" type="url" defaultValue={editItem?.image_url || ''} style={{ padding: '0.75rem', border: '3px solid var(--border-color)', borderRadius: '4px' }} />
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            <label htmlFor="demo_url" style={{ fontWeight: 'bold' }}>URL Demo</label>
            <input id="demo_url" name="demo_url" type="url" defaultValue={editItem?.demo_url || ''} style={{ padding: '0.75rem', border: '3px solid var(--border-color)', borderRadius: '4px' }} />
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            <label htmlFor="repo_url" style={{ fontWeight: 'bold' }}>URL Repositori (Github)</label>
            <input id="repo_url" name="repo_url" type="url" defaultValue={editItem?.repo_url || ''} style={{ padding: '0.75rem', border: '3px solid var(--border-color)', borderRadius: '4px' }} />
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            <label htmlFor="tech_stack" style={{ fontWeight: 'bold' }}>Tech Stack (Pisahkan dengan koma)</label>
            <input id="tech_stack" name="tech_stack" type="text" defaultValue={editItem?.tech_stack?.join(', ') || ''} placeholder="React, Next.js, CSS" style={{ padding: '0.75rem', border: '3px solid var(--border-color)', borderRadius: '4px' }} />
          </div>
          <div style={{ display: 'flex', gap: '1rem', marginTop: '1rem' }}>
            <button type="submit" className="n-button" style={{ flex: 1 }}>{editItem ? 'Simpan' : 'Tambah'}</button>
            {editItem && (
              <Link href="/admin/dashboard/projects" className="n-button" style={{ flex: 1, backgroundColor: '#f5f5f5', textAlign: 'center', textDecoration: 'none' }}>Batal</Link>
            )}
          </div>
        </form>

        {/* List Projects */}
        <div style={{ flex: '1.5', minWidth: '300px', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <h2>Daftar Proyek</h2>
          {projects?.map(project => (
            <div key={project.id} className="n-card" style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <h3 style={{ margin: 0 }}>{project.title}</h3>
                <div style={{ display: 'flex', gap: '0.5rem' }}>
                  <Link href={`?edit=${project.id}`} className="n-button" style={{ backgroundColor: '#fff9c4', padding: '0.25rem 0.5rem', fontSize: '0.8rem', textDecoration: 'none' }}>Edit</Link>
                  <form action={async () => {
                    'use server'
                    await deleteProject(project.id)
                  }}>
                    <button type="submit" className="n-button" style={{ backgroundColor: '#ffcdd2', padding: '0.25rem 0.5rem', fontSize: '0.8rem' }}>Hapus</button>
                  </form>
                </div>
              </div>
              <p style={{ fontSize: '0.9rem', color: '#666' }}>{project.tech_stack?.join(', ')}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
