'use client';

export default function AdminDashboard({ admin, fmtDate, adminAction }) {
  return (
    <section className="section" id="admin">
      <h2>Admin dashboard</h2>
      <p>Manage users and typing results.</p>
      <div className="cards">
        <div className="card"><div className="big">{admin.stats.totalUsers}</div><h3>Total users</h3></div>
        <div className="card"><div className="big">{admin.stats.totalResults}</div><h3>Total tests</h3></div>
        <div className="card"><div className="big">{admin.stats.averageWpm}</div><h3>Average WPM</h3></div>
        <div className="card"><div className="big">{admin.stats.banglaTests} / {admin.stats.englishTests}</div><h3>Bangla / English tests</h3></div>
      </div>
      <h3>Users</h3>
      <div className="tablewrap"><table><thead><tr><th>Name</th><th>Email</th><th>Role</th><th>Joined</th><th>Actions</th></tr></thead>
        <tbody>{admin.users.map((u) => <tr key={u.id}><td>{u.name}</td><td>{u.email}</td><td>{u.role}</td><td>{fmtDate(u.createdAt)}</td><td><div className="adminactions"><button className="mini" onClick={() => adminAction('toggleRole', u.id)}>Toggle admin</button><button className="danger" onClick={() => adminAction('deleteUser', u.id)}>Delete</button></div></td></tr>)}</tbody>
      </table></div>
      <h3>Recent results</h3>
      <div className="tablewrap"><table><thead><tr><th>Name</th><th>WPM</th><th>Accuracy</th><th>Language</th><th>Date</th><th>Action</th></tr></thead>
        <tbody>{admin.results.map((r) => <tr key={r._id}><td>{r.name}</td><td>{r.wpm}</td><td>{r.accuracy}%</td><td>{r.language === 'bangla' ? 'বাংলা' : 'English'}</td><td>{fmtDate(r.createdAt)}</td><td><button className="danger" onClick={() => adminAction('deleteResult', r._id)}>Delete</button></td></tr>)}</tbody>
      </table></div>
    </section>
  );
}
