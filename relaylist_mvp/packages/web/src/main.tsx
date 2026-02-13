import React from 'react';
import ReactDOM from 'react-dom/client';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import './styles.css';
import App from './pages/App';
import Items from './pages/Items';
import NewItem from './pages/NewItem';
import ItemDetail from './pages/ItemDetail';
import Pricing from './pages/Pricing';

const router = createBrowserRouter([
  { path: '/', element: <App/>,
    children: [
      { index: true, element: <Items/> },
      { path: 'items/new', element: <NewItem/> },
      { path: 'items/:id', element: <ItemDetail/> },
      { path: 'pricing', element: <Pricing/> }
    ]
  }
]);

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <RouterProvider router={router} />
  </React.StrictMode>
);
