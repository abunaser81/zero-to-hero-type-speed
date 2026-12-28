'use client';

export default function LeaderboardSection({ boardFilter, setBoardFilter, loadLeaderboard, leaderboard, fmtDate }) {
  return (
    <section className="section" id="leaderboard">
      <h2>Leaderboard</h2>
      <p>The fastest verified results from Bangla and English tests.</p>
      <div className="filters">
        <select value={boardFilter.language} onChange={(e) => { const f = { ...boardFilter, language: e.target.value }; setBoardFilter(f); loadLeaderboard(f); }}><option value="all">All languages</option><option value="english">English</option><option value="bangla">বাংলা</option></select>
        <select value={boardFilter.difficulty} onChange={(e) => { const f = { ...boardFilter, difficulty: e.target.value }; setBoardFilter(f); loadLeaderboard(f); }}><option value="all">All levels</option><option value="easy">Easy</option><option value="medium">Medium</option><option value="hard">Hard</option></select>
        <select value={boardFilter.duration} onChange={(e) => { const f = { ...boardFilter, duration: e.target.value }; setBoardFilter(f); loadLeaderboard(f); }}><option value="all">All durations</option><option value="60">1 minute</option><option value="120">2 minutes</option><option value="180">3 minutes</option><option value="300">5 minutes</option></select>
        <button className="btn light small" onClick={() => loadLeaderboard()}>Refresh</button>
      </div>
      <div className="tablewrap">
        <table><thead><tr><th>Rank</th><th>Name</th><th>WPM</th><th>Accuracy</th><th>Language</th><th>Level</th><th>Duration</th><th>Date</th></tr></thead>
          <tbody>{leaderboard.length ? leaderboard.map((r, i) => <tr key={r._id}><td className="rank">#{i + 1}</td><td>{r.name}</td><td><strong>{r.wpm}</strong></td><td>{r.accuracy}%</td><td>{r.language === 'bangla' ? 'বাংলা' : 'English'}</td><td>{r.difficulty}</td><td>{r.duration / 60} min</td><td>{fmtDate(r.createdAt)}</td></tr>) : <tr><td colSpan="8">No results yet. Be the first hero on the leaderboard.</td></tr>}</tbody>
        </table>
      </div>
    </section>
  );
}
