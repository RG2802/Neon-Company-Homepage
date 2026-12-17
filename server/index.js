import express from 'express';
import helmet from 'helmet';
import { rateLimit } from 'express-rate-limit';
import { existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  insertEnquiry,
  listEnquiries,
  insertReview,
  approvedReviews,
  pendingReviews,
  approveReview,
} from './db.js';
import { validateEnquiry, validateReview } from './validate.js';

const here = dirname(fileURLToPath(import.meta.url));
const distDir = join(here, '..', 'client', 'dist');
const PORT = Number(process.env.PORT) || 4000;
const ADMIN_TOKEN = process.env.ADMIN_TOKEN || '';

export const app = express();
app.disable('x-powered-by');
app.use(
  helmet({
    contentSecurityPolicy: {
      directives: {
        defaultSrc: ["'self'"],
        scriptSrc: ["'self'"],
        styleSrc: ["'self'", "'unsafe-inline'"],
        fontSrc: ["'self'", 'data:'],
        imgSrc: ["'self'", 'data:'],
        connectSrc: ["'self'"],
      },
    },
  })
);
app.use(express.json({ limit: '20kb' }));

// Form endpoints are rate limited per IP to keep spam out.
const formLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 20,
  standardHeaders: true,
  legacyHeaders: false,
  message: { ok: false, error: 'Too many submissions. Please try again later.' },
});

app.get('/api/health', (_req, res) => res.json({ ok: true }));

app.post('/api/enquiries', formLimiter, (req, res) => {
  // Honeypot: real users never fill this hidden field.
  if (req.body && req.body.website) return res.status(201).json({ ok: true });

  const { ok, errors, value } = validateEnquiry(req.body);
  if (!ok) return res.status(400).json({ ok: false, errors });

  const { kind, name, email, company, phone, details } = value;
  const result = insertEnquiry.run(kind, name, email, company, phone, JSON.stringify(details));
  res.status(201).json({ ok: true, reference: `NEO-${String(result.lastInsertRowid).padStart(5, '0')}` });
});

// Public reviews: only entries approved by an admin are ever returned.
app.get('/api/reviews', (_req, res) => {
  res.json({ ok: true, reviews: approvedReviews.all() });
});

app.post('/api/reviews', formLimiter, (req, res) => {
  if (req.body && req.body.website) return res.status(201).json({ ok: true });

  const { ok, errors, value } = validateReview(req.body);
  if (!ok) return res.status(400).json({ ok: false, errors });

  insertReview.run(value.name, value.company, value.email, value.message);
  res.status(201).json({ ok: true });
});

// Admin endpoints (disabled unless ADMIN_TOKEN is set).
function requireAdmin(req, res, next) {
  if (!ADMIN_TOKEN) return res.status(404).json({ ok: false });
  const header = req.get('authorization') || '';
  if (header !== `Bearer ${ADMIN_TOKEN}`) return res.status(401).json({ ok: false, error: 'Unauthorized' });
  next();
}

app.get('/api/admin/enquiries', requireAdmin, (_req, res) => {
  const rows = listEnquiries.all().map((r) => ({ ...r, details: JSON.parse(r.details) }));
  res.json({ ok: true, enquiries: rows });
});

app.get('/api/admin/reviews/pending', requireAdmin, (_req, res) => {
  res.json({ ok: true, reviews: pendingReviews.all() });
});

app.post('/api/admin/reviews/:id/approve', requireAdmin, (req, res) => {
  const id = Number(req.params.id);
  if (!Number.isInteger(id)) return res.status(400).json({ ok: false });
  const result = approveReview.run(id);
  res.json({ ok: result.changes > 0 });
});

app.use('/api', (_req, res) => res.status(404).json({ ok: false, error: 'Not found' }));

// In production the Express server also serves the built React app.
if (existsSync(distDir)) {
  app.use(express.static(distDir));
  // Single-page app fallback (Express 5 does not accept '*' as a route path).
  app.use((req, res, next) => {
    if (req.method !== 'GET') return next();
    res.sendFile(join(distDir, 'index.html'));
  });
}

// Last-resort error handler (e.g. malformed JSON).
app.use((err, _req, res, _next) => {
  const status = err.status || 500;
  res.status(status).json({ ok: false, error: status === 500 ? 'Server error' : 'Invalid request' });
});

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  app.listen(PORT, () => console.log(`Neon server running on http://localhost:${PORT}`));
}
