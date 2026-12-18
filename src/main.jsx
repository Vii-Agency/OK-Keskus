import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import './styles/fonts.css';
import './styles/index.css';
import App from './App.jsx';

const root = document.getElementById('root');
const app = (
  <StrictMode>
    <App />
  </StrictMode>
);

// Tootmisversioonis on HTML eelrenderdatud (vt scripts/prerender.js) → hüdreerime.
if (root.firstElementChild) hydrateRoot(root, app);
else createRoot(root).render(app);
