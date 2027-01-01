// PIN check shared by api/leads.js and api/project-update.js.
// The PINs live only in Vercel (PORTAL_PIN, MASTER_PIN). If one is not set, it never matches.
// Wrong guesses are limited per visitor and for the whole site. Each try is its own Blob
// record, written BEFORE the PIN is compared, so many guesses sent at once cannot pass the limit.
// 'verify' hands back a signed pass. The pages keep the pass, not the PIN, and send it in the
// same `pin` field. A pass skips the limits, so a stranger's guesses cannot lock out the crew.
// Changing either PIN ends every pass.

import { createHash, createHmac, randomUUID, timingSafeEqual } from 'crypto';
import { put, list, del } from '@vercel/blob';

const VISITOR_LIMIT = 5;
const VISITOR_WINDOW_MS = 15 * 60 * 1000;
const SITE_LIMIT = 100; // per clock hour
const PASS_MS = 30 * 24 * 60 * 60 * 1000;

const sha = (s) => createHash('sha256').update(String(s)).digest();
const same = (a, b) => timingSafeEqual(sha(a), sha(b));

function isPin(pin) {
  // Compare with both every time.
  const hits = [process.env.PORTAL_PIN, process.env.MASTER_PIN].map(
    (p) => !!(p && p.trim()) && same(pin, p.trim())
  );
  return hits.includes(true);
}

function sign(exp) {
  const { BLOB_READ_WRITE_TOKEN, PORTAL_PIN = '', MASTER_PIN = '' } = process.env;
  if (!BLOB_READ_WRITE_TOKEN) throw new Error('BLOB_READ_WRITE_TOKEN is not set');
  return createHmac('sha256', BLOB_READ_WRITE_TOKEN)
    .update(`pin-pass:${exp}:${PORTAL_PIN}:${MASTER_PIN}`)
    .digest('hex');
}

export function newPass() {
  const exp = Date.now() + PASS_MS;
  return `pass.${exp}.${sign(exp)}`;
}

function isPass(value) {
  const [, exp, mac] = value.split('.');
  return same(mac || '', sign(exp)) && Number(exp) > Date.now();
}

// Returns null when the PIN is right, or { status, error } to send back.
export async function checkPin(req, pin) {
  if (!pin) return { status: 401, error: 'Wrong PIN' };

  // Not counted as a guess: a pass is far too long to guess.
  if (String(pin).startsWith('pass.')) {
    return isPass(String(pin)) ? null : { status: 401, error: 'Wrong PIN' };
  }

  const now = Date.now();
  const hour = `pin-tries/${new Date(now).toISOString().slice(0, 13)}/`;
  const ip = req.headers['x-real-ip'] || 'unknown';
  // Keyed hash: the store never holds the visitor's address.
  const who = sha(`${process.env.BLOB_READ_WRITE_TOKEN}:${ip}`).toString('hex').slice(0, 24);

  const tries = async () => {
    const { blobs } = await list({ prefix: hour, limit: 1000 });
    const mine = blobs.filter((b) => {
      const [visitor, file] = b.pathname.slice(hour.length).split('/');
      return visitor === who && now - Number(file.split('-')[0]) < VISITOR_WINDOW_MS;
    });
    return { mine: mine.length, all: blobs.length };
  };
  const locked = { status: 429, error: 'Too many wrong PINs. Try again in an hour.' };

  const before = await tries();
  if (before.mine >= VISITOR_LIMIT || before.all >= SITE_LIMIT) return locked;

  const record = await put(`${hour}${who}/${now}-${randomUUID()}.txt`, '1', {
    access: 'public',
    contentType: 'text/plain',
  });
  const after = await tries();
  if (after.mine > VISITOR_LIMIT || after.all > SITE_LIMIT) return locked;
  if (!isPin(String(pin))) return { status: 401, error: 'Wrong PIN' };

  await del(record.url).catch((e) => console.error('[PIN] could not clear a good try', e));
  return null;
}
