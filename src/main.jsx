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

// Loading screen (src/splash.html): stays until the page's pictures and fonts are in, for at least
// one full wing beat and at most 5 seconds, then fades away.
(() => {
  const box = document.getElementById('sp-preloader');
  if (!box) return;
  const pause = (ms) => new Promise((done) => setTimeout(done, ms));
  const loaded = new Promise((done) => {
    if (document.readyState === 'complete') done();
    else window.addEventListener('load', done, { once: true });
  }).then(() => document.fonts?.ready);
  const shown = performance.now() - (window.__splashStart || 0);
  Promise.all([Promise.race([loaded, pause(5000)]), pause(Math.max(0, 1500 - shown))]).then(() => {
    box.classList.add('spl-done');
    setTimeout(() => box.remove(), 500);
  });
})();
