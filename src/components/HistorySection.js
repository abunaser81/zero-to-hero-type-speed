'use client';

export default function HistorySection({ user, history, fmtDate }) {
  return (
    <section className="section" id="history">
      <h2>Your history</h2>
      <p>{user ? 'Your recent saved tests and progress.' : 'Log in or create an account to save your personal history.'}</p>
      {user ? <div className="tablewrap">
        <table><thead><tr><th>Date</th><th>WPM</th><th>CPM</th><th>Accuracy</th><th>Language</th><th>Level</th><th>Duration</th></tr></thead>
          <tbody>{history.length ? history.map((r) => <tr key={r._id}><td>{fmtDate(r.createdAt)}</td><td><strong>{r.wpm}</strong></td><td>{r.cpm}</td><td>{r.accuracy}%</td><td>{r.language === 'bangla' ? 'বাংলা' : 'English'}</td><td>{r.difficulty}</td><td>{r.duration / 60} min</td></tr>) : <tr><td colSpan="7">No saved tests yet.</td></tr>}</tbody>
        </table>
      </div> : null}
    </section>
  );
}
