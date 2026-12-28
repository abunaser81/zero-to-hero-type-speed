'use client';

export default function SiteHeader({ user, onLogin, onLogout }) {
  return (
    <header className="topbar">
      <a className="logo" href="#top">Zero <span>to</span> Hero Type Speed</a>
      <nav className="nav">
        <a href="#test">Test</a>
        <a href="#leaderboard">Leaderboard</a>
        <a href="#history">History</a>
        {user && user.role === 'admin' && <a href="#admin">Admin</a>}
        {user ? <><span>{user.name}</span><button onClick={onLogout}>Log out</button></> : <button className="btn small" onClick={onLogin}>Login</button>}
      </nav>
    </header>
  );
}
