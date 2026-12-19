import express from 'express';
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT || 3000);
const isProduction = process.env.NODE_ENV === 'production';
const DATA_DIR = path.join(__dirname, '.data');
const MESSAGES_FILE = path.join(DATA_DIR, 'messages.json');

const app = express();
app.disable('x-powered-by');
app.use(express.json({ limit: '64kb' }));

function saveMessage(entry: Record<string, string>) {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  let existing: Array<Record<string, string>> = [];
  if (fs.existsSync(MESSAGES_FILE)) {
    try {
      const raw = fs.readFileSync(MESSAGES_FILE, 'utf8');
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        existing = parsed;
      }
    } catch {
      existing = [];
    }
  }
  existing.push(entry);
  fs.writeFileSync(MESSAGES_FILE, JSON.stringify(existing, null, 2), 'utf8');
}

app.post('/api/contact', (req, res) => {
  const body = req.body && typeof req.body === 'object' ? req.body : {};
  const name = typeof body.name === 'string' ? body.name.trim() : '';
  const email = typeof body.email === 'string' ? body.email.trim() : '';
  const topic = typeof body.topic === 'string' ? body.topic.trim().slice(0, 80) : 'General hello';
  const message = typeof body.message === 'string' ? body.message.trim() : '';

  if (name.length < 2 || name.length > 120) {
    res.status(400).json({ error: 'Please provide a valid name (2–120 characters).' });
    return;
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(email) || email.length > 160) {
    res.status(400).json({ error: 'Please provide a valid email address.' });
    return;
  }

  if (message.length < 10 || message.length > 4000) {
    res.status(400).json({ error: 'Message must be between 10 and 4,000 characters.' });
    return;
  }

  const id = `MSG-${crypto.randomBytes(3).toString('hex').toUpperCase()}`;
  const submittedAt = new Date().toISOString();

  try {
    saveMessage({ id, name, email, topic, message, submittedAt });
    res.status(201).json({ id, submittedAt, status: 'received' });
  } catch (err) {
    console.error('Failed to persist contact message:', err);
    res.status(500).json({ error: 'Unable to save your message right now. Please try again.' });
  }
});

async function startServer() {
  if (isProduction) {
    const distDir = path.join(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  } else {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server listening on http://localhost:${PORT}`);
  });
}

startServer();
