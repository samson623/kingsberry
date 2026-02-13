import { useState } from 'react';

export default function NewItem(){
  const [title, setTitle] = useState('');
  const [price, setPrice] = useState(0);
  return (
    <div className="card space-y-4">
      <h1 className="text-lg font-bold">New Item</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <label className="block">
          <div className="text-sm mb-1">Title</div>
          <input className="w-full border rounded px-3 py-2" value={title} onChange={e=>setTitle(e.target.value)} />
        </label>
        <label className="block">
          <div className="text-sm mb-1">Price (USD)</div>
          <input type="number" className="w-full border rounded px-3 py-2" value={price} onChange={e=>setPrice(Number(e.target.value))} />
        </label>
      </div>
      <button className="btn">Save Draft</button>
    </div>
  );
}
