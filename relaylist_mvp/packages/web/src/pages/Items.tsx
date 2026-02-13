import { Link } from 'react-router-dom';

const demoItems = [
  { id: 'itm_1', title: 'Nintendo Game Boy DMG-01', price_cents: 8999, status: 'draft' },
  { id: 'itm_2', title: 'Charizard Base Set (Holo)', price_cents: 16999, status: 'posted' }
];

export default function Items(){
  return (
    <div className="card">
      <div className="flex items-center justify-between mb-4">
        <h1 className="text-lg font-bold">Items</h1>
        <Link to="/items/new" className="btn">Add Item</Link>
      </div>
      <table className="w-full text-sm">
        <thead>
          <tr className="text-left border-b">
            <th className="py-2">Title</th>
            <th className="py-2">Price</th>
            <th className="py-2">Status</th>
            <th className="py-2"></th>
          </tr>
        </thead>
        <tbody>
          {demoItems.map(i => (
            <tr key={i.id} className="border-b last:border-0">
              <td className="py-2">{i.title}</td>
              <td className="py-2">${(i.price_cents/100).toFixed(2)}</td>
              <td className="py-2">{i.status}</td>
              <td className="py-2 text-right">
                <Link to={`/items/${i.id}`} className="btn">Open</Link>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
