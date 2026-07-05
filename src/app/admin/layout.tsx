import Link from 'next/link'
import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  return (
    <div style={{ display: 'flex', minHeight: '100vh' }}>
      {user && (
        <aside style={{ width: '250px', borderRight: '4px solid var(--border-color)', padding: '2rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <h2>Admin Panel</h2>
          <nav style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            <Link href="/admin/dashboard" className="n-button" style={{ justifyContent: 'flex-start' }}>Dashboard</Link>
            <Link href="/admin/dashboard/profile" className="n-button" style={{ justifyContent: 'flex-start' }}>Profil</Link>
            <Link href="/admin/dashboard/experiences" className="n-button" style={{ justifyContent: 'flex-start' }}>Pengalaman</Link>
            <Link href="/admin/dashboard/projects" className="n-button" style={{ justifyContent: 'flex-start' }}>Proyek</Link>
            <Link href="/admin/dashboard/skills" className="n-button" style={{ justifyContent: 'flex-start' }}>Keahlian</Link>
          </nav>
          <div style={{ marginTop: 'auto' }}>
            <form action="/auth/signout" method="post">
              <button type="submit" className="n-button" style={{ width: '100%', backgroundColor: 'var(--text-color)', color: 'var(--surface-color)' }}>
                Logout
              </button>
            </form>
          </div>
        </aside>
      )}
      <main style={{ flex: 1, padding: '2rem' }}>
        {children}
      </main>
    </div>
  )
}
