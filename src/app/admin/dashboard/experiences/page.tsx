import { createClient } from '@/lib/supabase/server'
import { addExperience, deleteExperience, updateExperience } from './actions'
import Link from 'next/link'

export default async function ExperiencesAdminPage(props: { searchParams: Promise<{ edit?: string }> | { edit?: string } }) {
  const supabase = await createClient()
  const { data: experiences } = await supabase.from('experiences').select('*').order('start_date', { ascending: false })
  
  const searchParams = await props.searchParams;
  const editId = searchParams?.edit;
  const editItem = editId ? experiences?.find(e => e.id === editId) : null;

  return (
    <div>
      <h1 style={{ marginBottom: '2rem' }}>Kelola Pengalaman</h1>
      
      <div style={{ display: 'flex', gap: '2rem', flexWrap: 'wrap', alignItems: 'flex-start' }}>
        {/* Form Add / Edit */}
        <form action={editItem ? updateExperience.bind(null, editItem.id) : addExperience} className="n-card" style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', flex: '1', minWidth: '300px' }}>
          <h2>{editItem ? 'Edit Pengalaman' : 'Tambah Pengalaman'}</h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            <label htmlFor="company_name" style={{ fontWeight: 'bold' }}>Nama Perusahaan</label>
            <input id="company_name" name="company_name" type="text" defaultValue={editItem?.company_name || ''} required style={{ padding: '0.75rem', border: '3px solid var(--border-color)', borderRadius: '4px' }} />
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            <label htmlFor="position" style={{ fontWeight: 'bold' }}>Posisi / Jabatan</label>
            <input id="position" name="position" type="text" defaultValue={editItem?.position || ''} required style={{ padding: '0.75rem', border: '3px solid var(--border-color)', borderRadius: '4px' }} />
          </div>
          <div style={{ display: 'flex', gap: '1rem' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', flex: 1 }}>
              <label htmlFor="start_date" style={{ fontWeight: 'bold' }}>Tanggal Mulai</label>
              <input id="start_date" name="start_date" type="date" defaultValue={editItem?.start_date || ''} required style={{ padding: '0.75rem', border: '3px solid var(--border-color)', borderRadius: '4px' }} />
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', flex: 1 }}>
              <label htmlFor="end_date" style={{ fontWeight: 'bold' }}>Tanggal Selesai</label>
              <input id="end_date" name="end_date" type="date" defaultValue={editItem?.end_date || ''} style={{ padding: '0.75rem', border: '3px solid var(--border-color)', borderRadius: '4px' }} />
            </div>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <input type="checkbox" id="is_current" name="is_current" defaultChecked={editItem?.is_current || false} style={{ width: '20px', height: '20px', border: '3px solid black' }} />
            <label htmlFor="is_current" style={{ fontWeight: 'bold' }}>Masih bekerja di sini</label>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            <label htmlFor="description" style={{ fontWeight: 'bold' }}>Deskripsi Pekerjaan</label>
            <textarea id="description" name="description" rows={4} defaultValue={editItem?.description || ''} style={{ padding: '0.75rem', border: '3px solid var(--border-color)', borderRadius: '4px' }}></textarea>
          </div>
          <div style={{ display: 'flex', gap: '1rem', marginTop: '1rem' }}>
            <button type="submit" className="n-button" style={{ flex: 1 }}>{editItem ? 'Simpan' : 'Tambah'}</button>
            {editItem && (
              <Link href="/admin/dashboard/experiences" className="n-button" style={{ flex: 1, backgroundColor: '#f5f5f5', textAlign: 'center', textDecoration: 'none' }}>Batal</Link>
            )}
          </div>
        </form>

        {/* List Experiences */}
        <div style={{ flex: '1.5', minWidth: '300px', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <h2>Daftar Pengalaman</h2>
          {experiences?.map(exp => (
            <div key={exp.id} className="n-card" style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <h3 style={{ margin: 0 }}>{exp.position}</h3>
                <div style={{ display: 'flex', gap: '0.5rem' }}>
                  <Link href={`?edit=${exp.id}`} className="n-button" style={{ backgroundColor: '#fff9c4', padding: '0.25rem 0.5rem', fontSize: '0.8rem', textDecoration: 'none' }}>Edit</Link>
                  <form action={async () => {
                    'use server'
                    await deleteExperience(exp.id)
                  }}>
                    <button type="submit" className="n-button" style={{ backgroundColor: '#ffcdd2', padding: '0.25rem 0.5rem', fontSize: '0.8rem' }}>Hapus</button>
                  </form>
                </div>
              </div>
              <p style={{ fontWeight: 'bold' }}>{exp.company_name}</p>
              <p style={{ fontSize: '0.9rem' }}>{exp.start_date} - {exp.is_current ? 'Sekarang' : exp.end_date}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
