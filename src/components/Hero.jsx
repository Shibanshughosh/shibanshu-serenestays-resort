import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ChevronRight } from 'lucide-react';
import { SERENE_DATA } from '../data/resortData';

export default function Hero({ setRoute, setBookingState, showToast }) {
  const [checkIn, setCheckIn] = useState('');
  const [checkOut, setCheckOut] = useState('');
  const [guests, setGuests] = useState(2);
  const [bgImage, setBgImage] = useState(SERENE_DATA.resortInfo.heroImage);

  useEffect(() => {
    const img = new Image();
    img.src = SERENE_DATA.resortInfo.heroImage;
    img.onerror = () => {
      setBgImage(SERENE_DATA.resortInfo.fallbackHeroImage);
    };
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    setBookingState(prev => ({
      ...prev,
      checkIn: checkIn || prev.checkIn,
      checkOut: checkOut || prev.checkOut,
      guests: parseInt(guests, 10)
    }));
    showToast(`Searching availability for ${guests} guests...`);
    setRoute('rooms');
  };

  return (
    <section className="hero">
      {/* Ken Burns Slow Zoom Background Layer */}
      <div 
        className="hero-bg-layer"
        style={{ backgroundImage: `url('${bgImage}')` }}
      />
      
      {/* Dark Luxury Gradient Overlay */}
      <div className="hero-overlay-layer" />

      {/* Main Hero Content Container */}
      <div className="container" style={{ position: 'relative', zIndex: 10 }}>
        <motion.div 
          className="hero-content"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <p className="hero-subtitle">SERENESTAYS · Eco-Luxury Resort | Seychelles</p>
          <h1 className="hero-title font-serif">Where Untamed Nature Meets Unrivaled Luxury</h1>
          <p className="hero-description">
            Eighteen handcrafted oceanfront villas suspended over pristine waters. Experience volcanic hot springs, organic fine dining, and total serenity.
          </p>
          <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
            <button className="btn btn-gold" onClick={() => setRoute('rooms')}>
              Explore Our Suites <ChevronRight size={16} />
            </button>
            <button 
              className="btn btn-outline" 
              onClick={() => setRoute('experiences')}
              style={{ color: 'var(--text-light)', borderColor: 'rgba(255,255,255,0.4)' }}
            >
              Discover Wellness
            </button>
          </div>
        </motion.div>
      </div>

      {/* Glassmorphism Floating Availability Search Bar */}
      <div className="container" style={{ position: 'relative', zIndex: 10 }}>
        <form className="glass-search-bar" onSubmit={handleSearch}>
          <div className="glass-field-box">
            <div style={{ width: '100%' }}>
              <label>Check-in</label>
              <input 
                type="date" 
                value={checkIn}
                onChange={(e) => setCheckIn(e.target.value)}
              />
            </div>
          </div>

          <div className="glass-field-box">
            <div style={{ width: '100%' }}>
              <label>Check-out</label>
              <input 
                type="date" 
                value={checkOut}
                onChange={(e) => setCheckOut(e.target.value)}
              />
            </div>
          </div>

          <div className="glass-field-box">
            <div style={{ width: '100%' }}>
              <label>Guests</label>
              <select value={guests} onChange={(e) => setGuests(e.target.value)}>
                <option value="1">1 Adult</option>
                <option value="2">2 Adults</option>
                <option value="4">4 Guests</option>
                <option value="6">6 Guests</option>
              </select>
            </div>
          </div>

          <button type="submit" className="glass-btn-mockup">
            Check Availability
          </button>
        </form>
      </div>
    </section>
  );
}
