'use client';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import AdminDashboard from './AdminDashboard';
import AuthModal from './AuthModal';
import HistorySection from './HistorySection';
import LeaderboardSection from './LeaderboardSection';
import ScoreGuide from './ScoreGuide';
import SiteHeader from './SiteHeader';

const BANKS = {
  english: {
    easy: 'the of and a to in is you that it he was for on are as with his they at be this have from or one had by word but not what all were we when your can said there use each which she do how their if will up other about out many then them these so some her would make like him into time has look two more write go see number no way could people my than first water been call who oil its now find long down day did get come made may part'.split(' '),
    medium: 'answer between road part govern fast self street power country question work play point system program question night point north south build value learn change watch follow stop create speak read allow add spend grow open walk win teach offer remember love consider appear buy wait serve die send expect build stay fall cut reach kill remain suggest raise pass sell require report decide pull return explain hope develop carry break receive agree support hit produce eat cover catch draw choose cause point listen real place close fear bring bear wonder smile village market garden journey morning evening family friend school teacher student computer keyboard practice'.split(' '),
    hard: 'extraordinary responsibility characteristic communication development environment opportunity particularly unfortunately nevertheless independence organisation professional information technology university Bangladesh celebration determination imagination knowledge language literature mathematics philosophy psychology revolution satisfactory temperature understanding vocabulary achievement arrangement competition confidence consequence description dictionary education experience generation government historical immediately independence international investigation neighbourhood performance personality presentation pronunciation questionnaire recommendation representative secretary significant simultaneous sophisticated subsequently thermometer transportation unbelievable uncomfortable unfortunately vocabulary'.split(' ')
  },
  bangla: {
    easy: 'আমি তুমি সে আমরা তারা আমার তোমার তার আমাদের ভালো খারাপ বড় ছোট নতুন পুরনো দিন রাত সকাল বিকাল আজ কাল এখন পরে আগে এখানে সেখানে কোথায় কেন কেমন কী কে কোন এই সেই একটি দুটি তিন সব অনেক কিছু মানুষ বন্ধু পরিবার স্কুল বই খাতা কলম বাড়ি ঘর রাস্তা শহর গ্রাম দেশ বাংলা ভাষা কথা কাজ সময় জীবন মন হাত চোখ মুখ মাথা পানি খাবার ভাত মাছ ফল ফুল গাছ নদী আকাশ মাটি সূর্য চাঁদ তারা আলো বাতাস বৃষ্টি মেঘ'.split(' '),
    medium: 'বাংলাদেশ ঢাকা চট্টগ্রাম খুলনা রাজশাহী সিলেট বরিশাল রংপুর ময়মনসিংহ বিশ্ববিদ্যালয় শিক্ষার্থী শিক্ষক অধ্যাপক গ্রন্থাগার পরীক্ষা ফলাফল সাফল্য পরিশ্রম অধ্যবসায় অনুশীলন দক্ষতা অভিজ্ঞতা জ্ঞান বিজ্ঞান প্রযুক্তি কম্পিউটার ইন্টারনেট মোবাইল যোগাযোগ তথ্য সংবাদ পত্রিকা সাহিত্য কবিতা গল্প উপন্যাস ইতিহাস ভূগোল অর্থনীতি রাজনীতি সমাজ সংস্কৃতি ঐতিহ্য উৎসব আনন্দ ভালোবাসা সম্মান দায়িত্ব কর্তব্য স্বাধীনতা গণতন্ত্র উন্নয়ন অগ্রগতি ভবিষ্যৎ পরিকল্পনা সিদ্ধান্ত সমস্যা সমাধান চিন্তা ভাবনা অনুভূতি স্মৃতি স্বপ্ন আশা বিশ্বাস সাহস শক্তি'.split(' '),
    hard: 'আন্তর্জাতিক বিশ্ববিদ্যালয় প্রতিষ্ঠান পরিচালনা প্রশাসনিক সাংগঠনিক অর্থনৈতিক সামাজিক রাজনৈতিক সাংস্কৃতিক ঐতিহাসিক ভৌগোলিক বৈজ্ঞানিক প্রযুক্তিগত যোগাযোগব্যবস্থা তথ্যপ্রযুক্তি গবেষণা অনুসন্ধান বিশ্লেষণ মূল্যায়ন পর্যালোচনা সিদ্ধান্তগ্রহণ বাস্তবায়ন উন্নয়নশীল অগ্রগতিশীল দায়িত্বশীল কর্তব্যপরায়ণ অধ্যবসায়ী আত্মবিশ্বাসী সৃজনশীল উদ্ভাবনী প্রতিযোগিতামূলক আন্তঃসম্পর্ক পারস্পরিক সহযোগিতা সমন্বয়সাধন পরিবেশসংরক্ষণ জলবায়ুপরিবর্তন প্রাকৃতিকসম্পদ জীববৈচিত্র্য টেকসইউন্নয়ন মানবসম্পদ শিক্ষাব্যবস্থা স্বাস্থ্যসেবা জনস্বাস্থ্য খাদ্যনিরাপত্তা কৃষিউন্নয়ন শিল্পায়ন নগরায়ণ অবকাঠামো পরিবহনব্যবস্থা বিদ্যুৎশক্তি নবায়নযোগ্য সৌরশক্তি বায়ুশক্তি'.split(' ')
  }
};

function makeWords(language, difficulty) {
  const bank = BANKS[language][difficulty];
  return Array.from({ length: 400 }, () => bank[Math.floor(Math.random() * bank.length)]);
}
const fmtDate = (value) => value ? new Date(value).toLocaleString('en-GB') : '';
const levelFor = (wpm) => wpm >= 80 ? 'Hero level' : wpm >= 60 ? 'Professional' : wpm >= 40 ? 'Above average' : wpm >= 25 ? 'Getting faster' : 'Zero to hero in progress';

export default function Home() {
  const [language, setLanguage] = useState('english');
  const [difficulty, setDifficulty] = useState('easy');
  const [duration, setDuration] = useState(60);
  const [words, setWords] = useState(() => makeWords('english', 'easy'));
  const [index, setIndex] = useState(0);
  const [input, setInput] = useState('');
  const [statuses, setStatuses] = useState([]);
  const [started, setStarted] = useState(false);
  const [finished, setFinished] = useState(false);
  const [timeLeft, setTimeLeft] = useState(60);
  const [elapsed, setElapsed] = useState(0);
  const [finalResult, setFinalResult] = useState(null);
  const [message, setMessage] = useState('');
  const [user, setUser] = useState(null);
  const [token, setToken] = useState('');
  const [authOpen, setAuthOpen] = useState(false);
  const [authMode, setAuthMode] = useState('login');
  const [authForm, setAuthForm] = useState({ name: '', email: '', password: '' });
  const [guestName, setGuestName] = useState('');
  const [leaderboard, setLeaderboard] = useState([]);
  const [history, setHistory] = useState([]);
  const [admin, setAdmin] = useState(null);
  const [boardFilter, setBoardFilter] = useState({ language: 'all', difficulty: 'all', duration: 'all' });
  const inputRef = useRef(null);
  const savedRef = useRef(false);

  const api = useCallback(async (path, options = {}, authToken = token) => {
    const response = await fetch(path, { ...options, headers: { 'Content-Type': 'application/json', ...(authToken ? { Authorization: `Bearer ${authToken}` } : {}), ...(options.headers || {}) } });
    const data = await response.json().catch(() => ({}));
    if (!response.ok) throw new Error(data.error || 'Something went wrong.');
    return data;
  }, [token]);

  const reset = useCallback((nextLanguage = language, nextDifficulty = difficulty, nextDuration = duration) => {
    setWords(makeWords(nextLanguage, nextDifficulty)); setIndex(0); setInput(''); setStatuses([]);
    setStarted(false); setFinished(false); setTimeLeft(nextDuration); setElapsed(0); setFinalResult(null); setMessage(''); savedRef.current = false;
    setTimeout(() => inputRef.current && inputRef.current.focus(), 50);
  }, [language, difficulty, duration]);

  const stats = useMemo(() => {
    let correctWords = 0, wrongWords = 0, correctChars = 0, typedChars = 0;
    statuses.forEach((item) => { typedChars += item.typed.length; if (item.correct) { correctWords++; correctChars += item.word.length; } else wrongWords++; });
    const minutes = Math.max(elapsed, 1) / 60;
    return { correctWords, wrongWords, correctChars, typedChars, wpm: started ? Math.round(correctWords / minutes) : 0, cpm: started ? Math.round(correctChars / minutes) : 0, accuracy: typedChars ? Math.round((correctChars / typedChars) * 100) : 0 };
  }, [statuses, elapsed, started]);

  const loadLeaderboard = useCallback(async (filter = boardFilter) => {
    try { const data = await api(`/api/data?type=leaderboard&language=${filter.language}&difficulty=${filter.difficulty}&duration=${filter.duration}`, {}, ''); setLeaderboard(data.results || []); } catch { setLeaderboard([]); }
  }, [api, boardFilter]);

  const loadHistory = useCallback(async (authToken = token) => {
    if (!authToken) return setHistory([]);
    try { const data = await api('/api/data?type=history', {}, authToken); setHistory(data.results || []); } catch { setHistory([]); }
  }, [api, token]);

  const loadAdmin = useCallback(async (authToken = token) => {
    try { const data = await api('/api/data?type=admin', {}, authToken); setAdmin(data); } catch { setAdmin(null); }
  }, [api, token]);

  useEffect(() => { loadLeaderboard(); }, []);
  useEffect(() => {
    const savedToken = localStorage.getItem('zth-token') || '';
    const savedUser = localStorage.getItem('zth-user');
    if (savedToken && savedUser) { setToken(savedToken); const parsed = JSON.parse(savedUser); setUser(parsed); loadHistory(savedToken); if (parsed.role === 'admin') loadAdmin(savedToken); }
  }, []);

  const finish = useCallback(async () => {
    if (savedRef.current) return;
    savedRef.current = true; setFinished(true); setStarted(false);
    const minutes = duration / 60;
    const result = { language, difficulty, duration, wpm: Math.round(stats.correctWords / minutes), cpm: Math.round(stats.correctChars / minutes), accuracy: stats.accuracy, correctWords: stats.correctWords, wrongWords: stats.wrongWords, name: user ? user.name : (guestName.trim() || 'Guest') };
    setFinalResult(result);
    try {
      await api('/api/data', { method: 'POST', body: JSON.stringify({ action: 'save', ...result }) });
      setMessage(user ? 'Your result was saved to your history and the leaderboard.' : 'Your result was saved to the leaderboard. Log in to keep a personal history.');
      loadLeaderboard(); loadHistory(); if (user && user.role === 'admin') loadAdmin();
    } catch (error) { setMessage(`Result calculated, but saving failed: ${error.message}`); }
  }, [api, difficulty, duration, guestName, language, loadAdmin, loadHistory, loadLeaderboard, stats, user]);

  useEffect(() => {
    if (!started || finished) return;
    const timer = setInterval(() => { setElapsed((value) => value + 1); setTimeLeft((value) => Math.max(0, value - 1)); }, 1000);
    return () => clearInterval(timer);
  }, [started, finished]);
  useEffect(() => { if (started && timeLeft === 0) finish(); }, [timeLeft, started, finish]);

  function handleInput(event) {
    if (finished) return;
    const value = event.target.value;
    if (!started && value.trim()) setStarted(true);
    if (value.endsWith(' ')) {
      const typed = value.trim();
      if (!typed) return setInput('');
      const word = words[index];
      setStatuses((items) => [...items, { word, typed, correct: typed === word }]);
      setIndex((value2) => value2 + 1); setInput('');
    } else setInput(value);
  }

  async function submitAuth(event) {
    event.preventDefault(); setMessage('');
    try {
      const data = await api('/api/data', { method: 'POST', body: JSON.stringify({ action: authMode, ...authForm }) }, '');
      setToken(data.token); setUser(data.user); localStorage.setItem('zth-token', data.token); localStorage.setItem('zth-user', JSON.stringify(data.user));
      setAuthOpen(false); setMessage(`Welcome, ${data.user.name}.`); loadHistory(data.token); if (data.user.role === 'admin') loadAdmin(data.token);
    } catch (error) { setMessage(error.message); }
  }
  function logout() { setUser(null); setToken(''); setHistory([]); setAdmin(null); localStorage.removeItem('zth-token'); localStorage.removeItem('zth-user'); }
  async function adminAction(action, id) { try { await api('/api/data', { method: 'POST', body: JSON.stringify({ action, id }) }); loadAdmin(); loadLeaderboard(); } catch (error) { setMessage(error.message); } }
  function changeConfig(kind, value) {
    if (kind === 'language') { setLanguage(value); reset(value, difficulty, duration); }
    if (kind === 'difficulty') { setDifficulty(value); reset(language, value, duration); }
    if (kind === 'duration') { setDuration(value); reset(language, difficulty, value); }
  }
  const visibleWords = words.slice(Math.max(0, index - 4), index + 42);
  const visibleStart = Math.max(0, index - 4);

  return (
    <>
      <SiteHeader user={user} onLogin={() => setAuthOpen(true)} onLogout={logout} />
      <main className="wrap" id="top">
        <section className="hero" id="test">
          <div className="eyebrow">TYPING SPEED TEST</div>
          <h1>Test your typing skills</h1>
          <p>From zero to hero in Bangla or English. Choose your test, start typing and see your WPM and accuracy live.</p>
          <div className="controls">
            <div className="pillgroup">{[['english','English'],['bangla','বাংলা']].map(([value,label]) => <button key={value} className={language === value ? 'pill active' : 'pill'} onClick={() => changeConfig('language', value)}>{label}</button>)}</div>
            <div className="pillgroup">{[60,120,180,300].map((value) => <button key={value} className={duration === value ? 'pill active' : 'pill'} onClick={() => changeConfig('duration', value)}>{value / 60} min</button>)}</div>
            <div className="pillgroup">{['easy','medium','hard'].map((value) => <button key={value} className={difficulty === value ? 'pill active' : 'pill'} onClick={() => changeConfig('difficulty', value)}>{value[0].toUpperCase() + value.slice(1)}</button>)}</div>
          </div>
          {!user && <input type="text" placeholder="Your name for the leaderboard (optional)" value={guestName} onChange={(e) => setGuestName(e.target.value)} />}
          <div className="stats">
            <div className="stat"><b>{timeLeft}</b><span>seconds</span></div>
            <div className="stat"><b>{finalResult ? finalResult.wpm : stats.wpm}</b><span>words/min</span></div>
            <div className="stat"><b>{finalResult ? finalResult.cpm : stats.cpm}</b><span>chars/min</span></div>
            <div className="stat"><b>{finalResult ? finalResult.accuracy : stats.accuracy}</b><span>% accuracy</span></div>
          </div>
          <div className="testbox" onClick={() => inputRef.current && inputRef.current.focus()}>
            <div className="starttag">{finished ? 'Test finished' : started ? 'Keep typing' : 'Start typing'}</div>
            <div className={language === 'bangla' ? 'words bangla' : 'words'}>
              {visibleWords.map((word, offset) => { const i = visibleStart + offset; const status = statuses[i]; return <span key={i}><span className={`word ${i === index ? 'current' : ''} ${status ? (status.correct ? 'correct' : 'wrong') : ''}`}>{i === index ? word.split('').map((char, ci) => <span key={ci} className={input[ci] ? (input[ci] === char ? 'char correct' : 'char wrong') : 'char'}>{char}</span>) : word}</span>{' '}</span>; })}
            </div>
            <input ref={inputRef} className="hiddeninput" value={input} onChange={handleInput} onPaste={(e) => e.preventDefault()} autoFocus autoComplete="off" autoCapitalize="off" aria-label="Typing test input" />
          </div>
          <div className="actions"><button className="btn lime" onClick={() => reset()}>Restart test</button><button className="btn light" onClick={() => { setLanguage(language === 'english' ? 'bangla' : 'english'); reset(language === 'english' ? 'bangla' : 'english', difficulty, duration); }}>{language === 'english' ? 'বাংলা টেস্ট দিন' : 'Take the English test'}</button></div>
          {message && <p className="notice">{message}</p>}
          {finalResult && <div className="result"><div>YOUR RESULT</div><h2>{levelFor(finalResult.wpm)}</h2><div className="resultgrid"><div><b>{finalResult.wpm}</b><span>WPM</span></div><div><b>{finalResult.cpm}</b><span>CPM</span></div><div><b>{finalResult.accuracy}%</b><span>Accuracy</span></div><div><b>{finalResult.correctWords}</b><span>Correct words</span></div><div><b>{finalResult.wrongWords}</b><span>Wrong words</span></div></div><button className="btn lime" onClick={() => reset()}>Try again</button></div>}
        </section>

        <ScoreGuide />
        <LeaderboardSection boardFilter={boardFilter} setBoardFilter={setBoardFilter} loadLeaderboard={loadLeaderboard} leaderboard={leaderboard} fmtDate={fmtDate} />
        <HistorySection user={user} history={history} fmtDate={fmtDate} />
        {user && user.role === 'admin' && admin && <AdminDashboard admin={admin} fmtDate={fmtDate} adminAction={adminAction} />}
      </main>
      {authOpen && <AuthModal authMode={authMode} setAuthMode={setAuthMode} authForm={authForm} setAuthForm={setAuthForm} setAuthOpen={setAuthOpen} submitAuth={submitAuth} message={message} />}
    </>
  );
}
