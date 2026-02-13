import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';

type Comp = {
  title: string; price_cents: number; currency: string;
  condition?: string; status: 'active'|'sold'; source: string; url: string; captured_at: string;
};
type Stats = { min: number; median: number; max: number; count: number; };

export default function ItemDetail(){
  const { id } = useParams();
  const [comps, setComps] = useState<Comp[]>([]);
  const [stats, setStats] = useState<Stats|null>(null);

  useEffect(()=>{
    const api = import.meta.env.VITE_API_URL || 'http://localhost:5050';
    fetch(`${api}/api/items/${id}/comps`)
      .then(r=>r.json())
      .then(data=>{ setComps(data.comps); setStats(data.stats); });
  }, [id]);

  return (
    <div className="space-y-6">
      <div className="card">
        <h1 className="text-lg font-bold mb-2">Item {id}</h1>
        {stats && (
          <div className="text-sm mb-4">
            <b>Comps:</b> min ${(stats.min/100).toFixed(2)} · median ${(stats.median/100).toFixed(2)} · max ${(stats.max/100).toFixed(2)} ({stats.count})
          </div>
        )}
        <div className="overflow-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left border-b">
                <th className="py-2">Title</th>
                <th className="py-2">Price</th>
                <th className="py-2">Cond.</th>
                <th className="py-2">Status</th>
                <th className="py-2">Source</th>
                <th className="py-2">Captured</th>
                <th className="py-2">Link</th>
              </tr>
            </thead>
            <tbody>
              {comps.map((c,i)=>(
                <tr key={i} className="border-b last:border-0">
                  <td className="py-2 pr-4">{c.title}</td>
                  <td className="py-2">${(c.price_cents/100).toFixed(2)} {c.currency}</td>
                  <td className="py-2">{c.condition||'-'}</td>
                  <td className="py-2">{c.status}</td>
                  <td className="py-2">{c.source}</td>
                  <td className="py-2">{new Date(c.captured_at).toLocaleString()}</td>
                  <td className="py-2"><a href={c.url} target="_blank" rel="noreferrer">Open</a></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
