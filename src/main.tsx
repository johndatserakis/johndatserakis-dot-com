import '@fontsource-variable/archivo/wdth.css';
import 'src/styles/global.scss';

import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';

import { App } from 'src/App';
import { initAnalytics } from 'src/lib/analytics';

const root = document.getElementById('root');

if (!root) throw new Error('Missing #root element');

const app = (
  <StrictMode>
    <App />
  </StrictMode>
);

if (root.firstElementChild) {
  hydrateRoot(root, app);
} else {
  createRoot(root).render(app);
}

if (import.meta.env.PROD) void initAnalytics();
