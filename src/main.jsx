import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

const rootElement = document.getElementById('root');

// Use hydrate if the app was pre-rendered (for react-snap)
if (rootElement.hasChildNodes()) {
  hydrateRoot(
    rootElement,
    <StrictMode>
      <App />
    </StrictMode>
  );
} else {
  // Use createRoot for normal client-side rendering
  createRoot(rootElement).render(
    <StrictMode>
      <App />
    </StrictMode>
  );
}
