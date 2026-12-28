export default function ScoreGuide() {
  return (
    <section className="section">
      <h2>What your score means</h2>
      <p>WPM counts correctly typed words per minute. Accuracy shows how cleanly you typed. Most people type around 38–40 WPM; professional typists often reach 65–75 WPM.</p>
      <div className="cards">
        <div className="card"><div className="big">30–40</div><h3>Average</h3><p>A solid everyday typing speed for study and office work.</p></div>
        <div className="card"><div className="big">41–64</div><h3>Above average</h3><p>You are faster than most typists. Keep practising for consistency.</p></div>
        <div className="card"><div className="big">65–75</div><h3>Professional</h3><p>Professional typist level, suitable for time-sensitive work.</p></div>
        <div className="card"><div className="big">80+</div><h3>Hero level</h3><p>Fast and accurate. This is the Zero to Hero standard.</p></div>
      </div>
    </section>
  );
}
