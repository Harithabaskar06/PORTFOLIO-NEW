import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { createBrowserRouter, RouterProvider } from 'react-router';
import Layout from './components/Layout.jsx';
import Home from './pages/Home.jsx';
import Work from './pages/Work.jsx';
import MyStory from './pages/MyStory.jsx';
import Contact from './pages/Contact.jsx';
import NotFound from './pages/NotFound.jsx';
import { doors } from './content.js';
import './styles/base.css';
import './styles/hero.css';
import './styles/doors.css';
import './styles/story.css';
import './styles/pages.css';
import './styles/card.css';

const router = createBrowserRouter([
  {
    element: <Layout />,
    children: [
      { path: '/', element: <Home /> },
      ...doors.map((door) => ({ path: `/${door.slug}`, element: <Work key={door.slug} door={door} /> })),
      { path: '/my-story', element: <MyStory /> },
      { path: '/contact', element: <Contact /> },
      { path: '*', element: <NotFound /> },
    ],
  },
]);

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
);
