import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';
import { SiteProvider } from './i18n';
import './styles.css';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <SiteProvider>
      <App />
    </SiteProvider>
  </StrictMode>,
);
