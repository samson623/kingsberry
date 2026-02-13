import { Outlet, Link, NavLink } from 'react-router-dom';

export default function App(){
  return (
    <div>
      <header className="bg-white border-b">
        <div className="container py-3 flex items-center gap-6">
          <Link to="/" className="font-extrabold text-xl">RelayList</Link>
          <nav className="flex gap-4 text-sm">
            <NavLink to="/" className={({isActive})=> isActive ? 'font-semibold' : ''}>Items</NavLink>
            <NavLink to="/items/new" className={({isActive})=> isActive ? 'font-semibold' : ''}>New Item</NavLink>
            <NavLink to="/pricing" className={({isActive})=> isActive ? 'font-semibold' : ''}>Pricing</NavLink>
          </nav>
        </div>
      </header>
      <main className="container py-6">
        <Outlet/>
      </main>
    </div>
  );
}
