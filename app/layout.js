export const metadata = { title: 'Zero to Hero Type Speed', description: 'Bangla and English typing speed tests with WPM, accuracy, leaderboard and history.' };

import './globals.css';
import SiteFooter from '../src/components/SiteFooter';

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        {children}
        <SiteFooter />
      </body>
    </html>
  );
}
