/**
 * Portfolio persistence with fast timeout fallback so blocked/disabled Firestore
 * never slows down the UI.
 */

export const normalizeUsername = (u) => (u || '').trim().replace(/^@/, '').toLowerCase();

const localKey = (u) => `pg_portfolio_${normalizeUsername(u)}`;

const withTimeout = (promise, ms = 2000) =>
  Promise.race([
    promise,
    new Promise((_, reject) => setTimeout(() => reject(new Error('timeout')), ms)),
  ]);

export function saveLocal(portfolio) {
  try {
    localStorage.setItem(localKey(portfolio.developer.username), JSON.stringify(portfolio));
    localStorage.setItem('pg_latest_portfolio', JSON.stringify(portfolio));
  } catch {
    /* storage unavailable */
  }
}

export function loadLocal(username) {
  try {
    const raw = localStorage.getItem(username ? localKey(username) : 'pg_latest_portfolio');
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

async function getDb() {
  const { db } = await import('../firestore');
  const fs = await import('firebase/firestore');
  return { db, fs };
}

/** Returns true if the portfolio was published, false otherwise. */
export async function saveRemote(portfolio, uid) {
  if (!uid) return false;
  try {
    const { db, fs } = await getDb();
    const clean = JSON.parse(JSON.stringify(portfolio));
    await withTimeout(
      fs.setDoc(fs.doc(db, 'portfolios', normalizeUsername(portfolio.developer.username)), {
        ownerUid: uid,
        portfolio: clean,
        updatedAt: fs.serverTimestamp(),
      }),
      2000
    );
    return true;
  } catch (err) {
    console.warn('Could not publish portfolio:', err?.code || err?.message || err);
    return false;
  }
}

export async function loadRemote(username) {
  try {
    const { db, fs } = await getDb();
    const snap = await withTimeout(
      fs.getDoc(fs.doc(db, 'portfolios', normalizeUsername(username))),
      2000
    );
    return snap.exists() ? snap.data().portfolio : null;
  } catch {
    return null;
  }
}

const stamp = (p) => Date.parse(p?.updatedAt || p?.createdAt || '') || 0;

/** Pick the most recently updated of the local and remote copies. */
export function pickNewest(a, b) {
  if (!a) return b || null;
  if (!b) return a;
  return stamp(a) >= stamp(b) ? a : b;
}
