/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { PageId } from './data/travelData';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { BookingPrefill } from './components/BookingSection';
import { HomeView } from './components/views/HomeView';
import { AboutView } from './components/views/AboutView';
import { ServicesView } from './components/views/ServicesView';
import { VehiclesView } from './components/views/VehiclesView';
import { GalleryView } from './components/views/GalleryView';
import { ContactView } from './components/views/ContactView';

const VALID_PAGES: PageId[] = [
  'home',
  'about',
  'services',
  'vehicles',
  'gallery',
  'contact',
];

function getInitialPage(): PageId {
  const hash = window.location.hash.replace('#', '') as PageId;
  return VALID_PAGES.includes(hash) ? hash : 'home';
}

export default function App() {
  const [activePage, setActivePage] = useState<PageId>(getInitialPage);
  const [bookingPrefill, setBookingPrefill] = useState<BookingPrefill | null>(null);

  useEffect(() => {
    const onHashChange = () => {
      const hash = window.location.hash.replace('#', '') as PageId;
      if (VALID_PAGES.includes(hash)) {
        setActivePage(hash);
      }
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const handleNavigate = (page: PageId) => {
    setActivePage(page);
    if (window.location.hash !== `#${page}`) {
      window.history.replaceState(null, '', `#${page}`);
    }
  };

  const handleStartBooking = (prefill: BookingPrefill) => {
    setBookingPrefill({ ...prefill });
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-slate-900">
      <Header activePage={activePage} onNavigate={handleNavigate} />

      <main className="flex-1">
        {activePage === 'home' && (
          <HomeView
            onNavigate={handleNavigate}
            onStartBooking={handleStartBooking}
            bookingPrefill={bookingPrefill}
          />
        )}
        {activePage === 'about' && <AboutView onNavigate={handleNavigate} />}
        {activePage === 'services' && (
          <ServicesView
            onNavigate={handleNavigate}
            onStartBooking={handleStartBooking}
          />
        )}
        {activePage === 'vehicles' && (
          <VehiclesView
            onNavigate={handleNavigate}
            onStartBooking={handleStartBooking}
          />
        )}
        {activePage === 'gallery' && <GalleryView onNavigate={handleNavigate} />}
        {activePage === 'contact' && (
          <ContactView bookingPrefill={bookingPrefill} />
        )}
      </main>

      <Footer onNavigate={handleNavigate} />
    </div>
  );
}
