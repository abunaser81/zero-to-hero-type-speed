export default function SiteFooter() {
  return (
    <footer className="yf-footer">
      <div className="yf-grid">
        <div>
          <p className="yf-brand">Zero to Hero.</p>
          <p>Practise Bangla and English typing, track progress and climb the leaderboard.</p>
          <div className="yf-social">
            <a href="https://www.facebook.com/ab.naser.50032" target="_blank" rel="noreferrer" aria-label="Facebook">f</a>
            <a href="https://github.com/abunaser81" target="_blank" rel="noreferrer" aria-label="GitHub">GH</a>
            <a href="https://wa.me/8801832617081" target="_blank" rel="noreferrer" aria-label="WhatsApp">W</a>
          </div>
        </div>
        <div>
          <h3>Quick Links</h3>
          <ul className="yf-links">
            <li><a href="/">Home</a></li>
            <li><a href="https://ab-naser.vercel.app" target="_blank" rel="noreferrer">Developer Portfolio</a></li>
          </ul>
        </div>
        <div>
          <h3>GET IN TOUCH</h3>
          <p><a href="tel:+8801832617081">01832-617081</a></p>
          <p><a href="mailto:abunaser50032@gmail.com">abunaser50032@gmail.com</a></p>
          <p>Chattogram, Bangladesh</p>
          <p>Abu Bin Naser, B.Sc in CSE, PCIU</p>
        </div>
      </div>
      <div className="yf-bottom">Copyright 2026 © Zero to Hero Type Speed. All Rights Reserved.</div>
    </footer>
  );
}
