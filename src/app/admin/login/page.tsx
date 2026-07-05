import { login } from './actions'

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>
}) {
  const { error } = await searchParams

  return (
    <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '80vh' }}>
      <div className="n-card" style={{ width: '100%', maxWidth: '400px' }}>
        <h1 style={{ textAlign: 'center', marginBottom: '2rem' }}>Admin Login</h1>
        {error && (
          <div style={{ backgroundColor: '#ffcdd2', border: '2px solid #d32f2f', padding: '1rem', marginBottom: '1rem', borderRadius: '4px', fontWeight: 'bold' }}>
            {error}
          </div>
        )}
        <form action={login} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            <label htmlFor="email" style={{ fontWeight: 'bold' }}>Email:</label>
            <input 
              id="email" 
              name="email" 
              type="email" 
              required 
              style={{ padding: '0.75rem', border: '3px solid var(--border-color)', borderRadius: '4px', fontSize: '1rem' }}
            />
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            <label htmlFor="password" style={{ fontWeight: 'bold' }}>Password:</label>
            <input 
              id="password" 
              name="password" 
              type="password" 
              required 
              style={{ padding: '0.75rem', border: '3px solid var(--border-color)', borderRadius: '4px', fontSize: '1rem' }}
            />
          </div>
          <button type="submit" className="n-button" style={{ marginTop: '1rem', width: '100%' }}>
            Login
          </button>
        </form>
      </div>
    </div>
  )
}
