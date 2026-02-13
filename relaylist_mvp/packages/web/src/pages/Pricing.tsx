import { useState } from 'react';

export default function Pricing(){
  const [rules, setRules] = useState(JSON.stringify({
    strategy: 'undercut_median',
    undercut_pct: 4,
    min_margin_pct: 20,
    stale_days_threshold: 14,
    stale_price_drop_pct: 3
  }, null, 2));

  return (
    <div className="card space-y-4">
      <h1 className="text-lg font-bold">Pricing Rules (per user)</h1>
      <p className="text-sm text-slate-600">Edit JSON, then save. Preview/apply is not wired in MVP.</p>
      <textarea className="w-full h-72 border rounded p-3 font-mono text-sm"
        value={rules} onChange={e=>setRules(e.target.value)} />
      <div className="flex gap-2">
        <button className="btn">Save Rules</button>
        <button className="btn">Preview Reprice</button>
      </div>
    </div>
  );
}
