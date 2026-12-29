import { useEffect, useState } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import FlowerShower from './components/FlowerShower';
import Home from './pages/Home';
import Schedule from './pages/Schedule';
import Magazine from './pages/Magazine';
import Gallery from './pages/Gallery';
import Announcements from './pages/Announcements';
import Teams from './pages/Teams';
import Alumni from './pages/Alumni';
import Venue from './pages/Venue';
import Sponsorship from './pages/Sponsorship';
import History from './pages/History';
import { useSite } from './i18n';

const pages = {
  home: [Home, 'Saraswati Puja IITB'],
  schedule: [Schedule, 'Schedule · Saraswati Puja IITB'],
  magazine: [Magazine, 'Swar o Lipi · Saraswati Puja IITB'],
  gallery: [Gallery, 'Gallery · Saraswati Puja IITB'],
  announcements: [Announcements, 'Announcements · Saraswati Puja IITB'],
  teams: [Teams, 'Teams · Saraswati Puja IITB'],
  history: [History, 'History · Saraswati Puja IITB'],
  'alumni-connect': [Alumni, 'Alumni Connect · Saraswati Puja IITB'],
  donate: [Alumni, 'Donate · Saraswati Puja IITB'], // the Alumni Connect page, opened at the UPI box
  venue: [Venue, 'Venue · Saraswati Puja IITB'],
  sponsorship: [Sponsorship, 'Sponsorship · Saraswati Puja IITB'],
};

// Pages are addressed as #schedule, #gallery … so the site works on any static
// host (GitHub Pages, Netlify, IITB web space) with no server rewrites.
function readRoute() {
  const h = window.location.hash.replace(/^#\/?/, '');
  return pages[h] ? h : 'home';
}

export default function App() {
  const { t } = useSite();
  const [route, setRoute] = useState(readRoute);

  useEffect(() => {
    const onHash = () => {
      setRoute(readRoute());
      window.scrollTo({ top: 0 });
    };
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  const [Page, title] = pages[route];
  const shownTitle = route === 'home' ? t('Saraswati Puja IITB') : `${t(title.split(' · ')[0])} · ${t('Saraswati Puja IITB')}`;
  useEffect(() => {
    if (route !== 'donate') return undefined;
    const go = () => document.getElementById('donate-box')?.scrollIntoView({ block: 'center' });
    go();
    const id = setTimeout(go, 350); // once more after fonts settle
    return () => clearTimeout(id);
  }, [route]);
  useEffect(() => { document.title = shownTitle; }, [shownTitle]);

  return (
    <>
      <FlowerShower />
      <Header route={route} />
      <main id="main" tabIndex={-1} style={{ outline: 'none' }}>
        <Page />
      </main>
      <Footer />
    </>
  );
}
