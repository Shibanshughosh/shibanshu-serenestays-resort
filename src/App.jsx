import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import SuiteCard from './components/SuiteCard';
import SuiteModal from './components/SuiteModal';
import SideBookingWidget from './components/SideBookingWidget';
import BookingWizard from './components/BookingWizard';
import Experiences from './components/Experiences';
import Footer from './components/Footer';
import { SERENE_DATA } from './data/resortData';

export default function App() {
  const [route, setRoute] = useState('home');
  const [selectedSuite, setSelectedSuite] = useState(SERENE_DATA.suites[0]);
  const [activeCategory, setActiveCategory] = useState('all');
  const [activeModalSuite, setActiveModalSuite] = useState(null);
  const [toastMessage, setToastMessage] = useState(null);

  const getTomorrowDate = (offsetDays = 1) => {
    const date = new Date();
    date.setDate(date.getDate() + offsetDays);
    return date.toISOString().split('T')[0];
  };

  const [bookingState, setBookingState] = useState({
    checkIn: getTomorrowDate(1),
    checkOut: getTomorrowDate(4),
    guests: 2
  });

  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3500);
  };

  const handleReserveSuite = (suite) => {
    setSelectedSuite(suite);
    setRoute('book');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const filteredSuites = activeCategory === 'all'
    ? SERENE_DATA.suites
    : SERENE_DATA.suites.filter(s => s.category === activeCategory);

  return (
    <div className="app-container">
      {/* Toast Alert */}
      {toastMessage && (
        <div style={{
          position: 'fixed',
          bottom: '2rem',
          right: '2rem',
          background: 'var(--bg-dark-olive)',
          color: 'var(--text-light)',
          padding: '1rem 1.5rem',
          borderRadius: 'var(--radius-pill)',
          zIndex: 3000,
          boxShadow: 'var(--shadow-lg)',
          fontSize: '0.9rem',
          border: '1px solid var(--border-gold)'
        }}>
          🌿 {toastMessage}
        </div>
      )}

      <Navbar currentRoute={route} setRoute={setRoute} />

      {/* VIEW 1: HOME (Matching Mockup 100%) */}
      {route === 'home' && (
        <>
          <Hero setRoute={setRoute} setBookingState={setBookingState} showToast={showToast} />

          <section style={{ padding: '3.5rem 0' }}>
            <div className="container">
              <h2 className="font-serif" style={{ fontSize: '2.8rem', marginBottom: '1.2rem' }}>
                Discover Our Sanctuaries
              </h2>

              {/* Filter Pills */}
              <div className="filter-pills">
                {[
                  { id: 'all', label: 'All' },
                  { id: 'ocean', label: 'Oceanfront' },
                  { id: 'forest', label: 'Canopy Treehouse' },
                  { id: 'penthouse', label: 'Royal Penthouse' },
                ].map((pill) => (
                  <button
                    key={pill.id}
                    className={`pill-btn ${activeCategory === pill.id ? (pill.id === 'penthouse' ? 'pill-btn active-gold' : 'pill-btn active') : ''}`}
                    onClick={() => setActiveCategory(pill.id)}
                  >
                    {pill.label}
                  </button>
                ))}
              </div>

              {/* 2-Column Dashboard Layout (Matching Mockup) */}
              <div className="dashboard-layout">
                {/* Left Column: Suite Cards Grid */}
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '1.8rem' }}>
                  {filteredSuites.map((suite) => (
                    <SuiteCard 
                      key={suite.id} 
                      suite={suite} 
                      onOpenModal={setActiveModalSuite}
                      onReserve={handleReserveSuite}
                    />
                  ))}
                </div>

                {/* Right Column: Glassmorphism Side Booking Widget (Matching Mockup 100%) */}
                <SideBookingWidget 
                  onReserve={handleReserveSuite}
                  setRoute={setRoute}
                  bookingState={bookingState}
                  setBookingState={setBookingState}
                />
              </div>
            </div>
          </section>

          {/* Eco Values Section */}
          <section style={{ background: 'var(--bg-dark-olive)', color: 'var(--text-light)', padding: '4.5rem 0', marginTop: '4rem' }}>
            <div className="container" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '3rem', textAlign: 'center' }}>
              <div>
                <div style={{ fontSize: '2.5rem', color: 'var(--accent-gold)', marginBottom: '1rem' }}>🌿</div>
                <h3 className="font-serif" style={{ color: 'var(--text-light)', marginBottom: '0.5rem' }}>100% Solar & Zero Carbon</h3>
                <p style={{ color: 'var(--text-light-muted)', fontSize: '0.95rem' }}>Powered entirely by clean solar microgrids and rainwater harvesting systems.</p>
              </div>
              <div>
                <div style={{ fontSize: '2.5rem', color: 'var(--accent-gold)', marginBottom: '1rem' }}>🌊</div>
                <h3 className="font-serif" style={{ color: 'var(--text-light)', marginBottom: '0.5rem' }}>Private Ocean Cliff Access</h3>
                <p style={{ color: 'var(--text-light-muted)', fontSize: '0.95rem' }}>Direct secluded staircase leads down to private bioluminescent coral reefs.</p>
              </div>
              <div>
                <div style={{ fontSize: '2.5rem', color: 'var(--accent-gold)', marginBottom: '1rem' }}>🍸</div>
                <h3 className="font-serif" style={{ color: 'var(--text-light)', marginBottom: '0.5rem' }}>24/7 Dedicated Butler</h3>
                <p style={{ color: 'var(--text-light-muted)', fontSize: '0.95rem' }}>Unobtrusive personalized service tailored to your exact dietary and schedule preferences.</p>
              </div>
            </div>
          </section>
        </>
      )}

      {/* VIEW 2: SUITES CATALOG */}
      {route === 'rooms' && (
        <div className="container" style={{ paddingTop: '7rem', minHeight: '80vh', paddingBottom: '4rem' }}>
          <div className="section-header">
            <p className="section-subtitle">Suite Selection</p>
            <h2 className="section-title font-serif">Explore Our Sanctuary Suites</h2>
            <p>Filter by view, size, or luxury category to find your perfect sanctuary.</p>
          </div>

          <div className="filter-tabs">
            {[
              { id: 'all', label: 'All Suites' },
              { id: 'ocean', label: 'Oceanfront' },
              { id: 'forest', label: 'Canopy Treehouse' },
              { id: 'penthouse', label: 'Royal Penthouse' },
              { id: 'garden', label: 'Zen Botanical' },
            ].map((tab) => (
              <button
                key={tab.id}
                className={`tab-btn ${activeCategory === tab.id ? 'active' : ''}`}
                onClick={() => setActiveCategory(tab.id)}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="suites-grid">
            {filteredSuites.map((suite) => (
              <SuiteCard 
                key={suite.id} 
                suite={suite} 
                onOpenModal={setActiveModalSuite}
                onReserve={handleReserveSuite}
              />
            ))}
          </div>
        </div>
      )}

      {/* VIEW 3: DIRECT BOOKING ENGINE */}
      {route === 'book' && (
        <BookingWizard 
          selectedSuite={selectedSuite}
          bookingState={bookingState}
          setBookingState={setBookingState}
          showToast={showToast}
          setRoute={setRoute}
        />
      )}

      {/* VIEW 4: EXPERIENCES */}
      {route === 'experiences' && (
        <Experiences onSelectExperience={() => handleReserveSuite(selectedSuite)} />
      )}

      {/* SUITE SPECS MODAL */}
      <SuiteModal 
        suite={activeModalSuite} 
        onClose={() => setActiveModalSuite(null)}
        onReserve={handleReserveSuite}
      />

      <Footer setRoute={setRoute} />
    </div>
  );
}
