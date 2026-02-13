import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import { createClient } from '@supabase/supabase-js';
import { Comparable } from '@relaylist/shared/src/types';
import { getMockComps } from './adapters/mockComps';

const app = express();
app.use(cors());
app.use(express.json({ limit: '5mb' }));

const PORT = process.env.PORT || 5050;
const supabaseUrl = process.env.SUPABASE_URL || '';
const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY || '';
const supabase = (supabaseUrl && serviceRoleKey) ? createClient(supabaseUrl, serviceRoleKey, { auth: { persistSession: false } }) : null;

app.get('/health', (_req, res) => res.json({ ok: true }));

// GET comparables for an item (mocked for MVP; swap adapter)
app.get('/api/items/:id/comps', async (req, res) => {
  const { id } = req.params;
  const { channel = 'all', status = 'all' } = req.query as Record<string,string>;
  const comps = getMockComps({ itemId: id, channel, status });

  // Validate and basic stats
  const parsed = comps.map(c => Comparable.parse(c));
  const prices = parsed.map(c => c.price_cents).sort((a,b)=>a-b);
  const median = prices.length ? prices[Math.floor(prices.length/2)] : 0;
  const min = prices[0] || 0;
  const max = prices[prices.length-1] || 0;

  res.json({ comps: parsed, stats: { min, median, max, count: parsed.length } });
});

// TODO: export pack (stub)
app.post('/api/items/:id/export-pack', async (req, res) => {
  res.json({ ok: true, message: 'Export pack generation is stubbed in MVP.' });
});

app.listen(PORT, () => console.log(`[api] listening on :${PORT}`));
