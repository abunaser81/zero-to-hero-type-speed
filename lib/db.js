import { MongoClient, ObjectId } from 'mongodb';
import crypto from 'crypto';

const uri = process.env.MONGODB_URI;
let clientPromise;

export async function getDb() {
  if (!uri) throw new Error('MONGODB_URI is not configured');
  if (!clientPromise) {
    const client = new MongoClient(uri, { maxPoolSize: 10 });
    clientPromise = client.connect();
  }
  const client = await clientPromise;
  const db = client.db(process.env.MONGODB_DB || 'typing');
  await Promise.all([
    db.collection('users').createIndex({ email: 1 }, { unique: true }),
    db.collection('results').createIndex({ userId: 1, createdAt: -1 }),
    db.collection('results').createIndex({ wpm: -1, accuracy: -1 })
  ]);
  return db;
}

export { ObjectId };

export function hashPassword(password, salt = crypto.randomBytes(16).toString('hex')) {
  const hash = crypto.scryptSync(password, salt, 64).toString('hex');
  return `${salt}:${hash}`;
}

export function verifyPassword(password, stored) {
  const [salt, hash] = String(stored || '').split(':');
  if (!salt || !hash) return false;
  const candidate = crypto.scryptSync(password, salt, 64);
  return crypto.timingSafeEqual(candidate, Buffer.from(hash, 'hex'));
}

const secret = () => process.env.AUTH_SECRET || process.env.MONGODB_URI || 'zero-to-hero-dev-secret';
const b64 = (value) => Buffer.from(JSON.stringify(value)).toString('base64url');

export function signToken(user) {
  const payload = b64({ sub: String(user._id), email: user.email, name: user.name, role: user.role, exp: Date.now() + 1000 * 60 * 60 * 24 * 30 });
  const signature = crypto.createHmac('sha256', secret()).update(payload).digest('base64url');
  return `${payload}.${signature}`;
}

export function readToken(request) {
  const header = request.headers.get('authorization') || '';
  const token = header.replace(/^Bearer\s+/i, '');
  const [payload, signature] = token.split('.');
  if (!payload || !signature) return null;
  const expected = crypto.createHmac('sha256', secret()).update(payload).digest('base64url');
  if (signature.length !== expected.length || !crypto.timingSafeEqual(Buffer.from(signature), Buffer.from(expected))) return null;
  try {
    const data = JSON.parse(Buffer.from(payload, 'base64url').toString());
    return data.exp > Date.now() ? data : null;
  } catch { return null; }
}

export function publicUser(user) {
  return { id: String(user._id), name: user.name, email: user.email, role: user.role, createdAt: user.createdAt };
}

export function cleanResult(result) {
  return { ...result, _id: String(result._id), userId: String(result.userId) };
}
