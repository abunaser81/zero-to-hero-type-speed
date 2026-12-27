import { NextResponse } from 'next/server';
import { getDb, ObjectId, hashPassword, verifyPassword, signToken, readToken, publicUser, cleanResult } from '../../../lib/db';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

const json = (data, status = 200) => NextResponse.json(data, { status });
const isAdmin = (auth) => auth && (auth.role === 'admin' || auth.email === (process.env.ADMIN_EMAIL || 'abunaser50032@gmail.com').toLowerCase());
const num = (value, min, max) => Math.min(max, Math.max(min, Number(value) || 0));

export async function GET(request) {
  try {
    const db = await getDb();
    const { searchParams } = new URL(request.url);
    const type = searchParams.get('type') || 'leaderboard';
    const auth = readToken(request);
    if (type === 'me') {
      if (!auth) return json({ user: null });
      const user = await db.collection('users').findOne({ _id: new ObjectId(auth.sub) });
      return json({ user: user ? publicUser(user) : null });
    }
    if (type === 'history') {
      if (!auth) return json({ error: 'Please log in first.' }, 401);
      const results = await db.collection('results').find({ userId: auth.sub }).sort({ createdAt: -1 }).limit(100).toArray();
      return json({ results: results.map(cleanResult) });
    }
    if (type === 'admin') {
      if (!isAdmin(auth)) return json({ error: 'Admin access only.' }, 403);
      const [users, results, totalUsers, totalResults] = await Promise.all([
        db.collection('users').find({}).sort({ createdAt: -1 }).limit(200).toArray(),
        db.collection('results').find({}).sort({ createdAt: -1 }).limit(200).toArray(),
        db.collection('users').countDocuments(),
        db.collection('results').countDocuments()
      ]);
      const avg = results.length ? results.reduce((sum, r) => sum + (r.wpm || 0), 0) / results.length : 0;
      return json({ stats: { totalUsers, totalResults, averageWpm: Math.round(avg), banglaTests: results.filter(r => r.language === 'bangla').length, englishTests: results.filter(r => r.language === 'english').length }, users: users.map(publicUser), results: results.map(cleanResult) });
    }
    const filter = {};
    for (const key of ['language', 'difficulty']) if (searchParams.get(key) && searchParams.get(key) !== 'all') filter[key] = searchParams.get(key);
    if (searchParams.get('duration') && searchParams.get('duration') !== 'all') filter.duration = Number(searchParams.get('duration'));
    const results = await db.collection('results').find(filter).sort({ wpm: -1, accuracy: -1, createdAt: -1 }).limit(50).toArray();
    return json({ results: results.map(cleanResult) });
  } catch (error) {
    return json({ error: error.message || 'Database unavailable.' }, 503);
  }
}

export async function POST(request) {
  try {
    const db = await getDb();
    const body = await request.json();
    const auth = readToken(request);
    if (body.action === 'signup' || body.action === 'login') {
      const email = String(body.email || '').trim().toLowerCase();
      const password = String(body.password || '');
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || password.length < 6) return json({ error: 'Enter a valid email and a password of at least 6 characters.' }, 400);
      if (body.action === 'signup') {
        const name = String(body.name || '').trim().slice(0, 60);
        if (!name) return json({ error: 'Please enter your name.' }, 400);
        const existing = await db.collection('users').findOne({ email });
        if (existing) return json({ error: 'An account with this email already exists. Please log in.' }, 409);
        const user = { name, email, passwordHash: hashPassword(password), role: email === (process.env.ADMIN_EMAIL || 'abunaser50032@gmail.com').toLowerCase() ? 'admin' : 'user', createdAt: new Date() };
        const inserted = await db.collection('users').insertOne(user);
        user._id = inserted.insertedId;
        return json({ token: signToken(user), user: publicUser(user) });
      }
      const user = await db.collection('users').findOne({ email });
      if (!user || !verifyPassword(password, user.passwordHash)) return json({ error: 'Invalid email or password.' }, 401);
      if (email === (process.env.ADMIN_EMAIL || 'abunaser50032@gmail.com').toLowerCase() && user.role !== 'admin') { user.role = 'admin'; await db.collection('users').updateOne({ _id: user._id }, { $set: { role: 'admin' } }); }
      return json({ token: signToken(user), user: publicUser(user) });
    }
    if (body.action === 'save') {
      const result = {
        userId: auth ? auth.sub : 'guest',
        name: String((auth && auth.name) || body.name || 'Guest').slice(0, 60),
        email: auth ? auth.email : '',
        language: body.language === 'bangla' ? 'bangla' : 'english',
        difficulty: ['easy', 'medium', 'hard'].includes(body.difficulty) ? body.difficulty : 'easy',
        duration: [60, 120, 180, 300].includes(Number(body.duration)) ? Number(body.duration) : 60,
        wpm: Math.round(num(body.wpm, 0, 400)),
        cpm: Math.round(num(body.cpm, 0, 2000)),
        accuracy: Math.round(num(body.accuracy, 0, 100)),
        correctWords: Math.round(num(body.correctWords, 0, 10000)),
        wrongWords: Math.round(num(body.wrongWords, 0, 10000)),
        createdAt: new Date()
      };
      const inserted = await db.collection('results').insertOne(result);
      return json({ result: cleanResult({ ...result, _id: inserted.insertedId }) });
    }
    if (!isAdmin(auth)) return json({ error: 'Admin access only.' }, 403);
    if (body.action === 'deleteResult') { await db.collection('results').deleteOne({ _id: new ObjectId(body.id) }); return json({ ok: true }); }
    if (body.action === 'deleteUser') { await db.collection('users').deleteOne({ _id: new ObjectId(body.id) }); await db.collection('results').deleteMany({ userId: String(body.id) }); return json({ ok: true }); }
    if (body.action === 'toggleRole') { const user = await db.collection('users').findOne({ _id: new ObjectId(body.id) }); if (user) await db.collection('users').updateOne({ _id: user._id }, { $set: { role: user.role === 'admin' ? 'user' : 'admin' } }); return json({ ok: true }); }
    return json({ error: 'Unknown action.' }, 400);
  } catch (error) {
    return json({ error: error.message || 'Database unavailable.' }, 503);
  }
}
