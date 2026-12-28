'use client';

export default function AuthModal({ authMode, setAuthMode, authForm, setAuthForm, setAuthOpen, submitAuth, message }) {
  return (
    <div className="modalback" onClick={() => setAuthOpen(false)}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <button className="close" onClick={() => setAuthOpen(false)}>×</button>
        <h2>{authMode === 'login' ? 'Welcome back' : 'Create your account'}</h2>
        <p>Save your history and compete on the leaderboard.</p>
        <div className="tabs">
          <button className={authMode === 'login' ? 'active' : ''} onClick={() => setAuthMode('login')}>Log in</button>
          <button className={authMode === 'signup' ? 'active' : ''} onClick={() => setAuthMode('signup')}>Sign up</button>
        </div>
        <form className="form" onSubmit={submitAuth}>
          {authMode === 'signup' && <input type="text" placeholder="Full name" value={authForm.name} onChange={(e) => setAuthForm({ ...authForm, name: e.target.value })} required />}
          <input type="email" placeholder="Email address" value={authForm.email} onChange={(e) => setAuthForm({ ...authForm, email: e.target.value })} required />
          <input type="password" placeholder="Password (at least 6 characters)" value={authForm.password} onChange={(e) => setAuthForm({ ...authForm, password: e.target.value })} required />
          <button className="btn lime" type="submit">{authMode === 'login' ? 'Log in' : 'Create account'}</button>
        </form>
        {message && <p className="notice error">{message}</p>}
      </div>
    </div>
  );
}
