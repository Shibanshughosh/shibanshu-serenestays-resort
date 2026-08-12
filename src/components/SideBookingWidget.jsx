import React, { useState } from 'react';
import { ChevronRight, Check } from 'lucide-react';
import { SERENE_DATA } from '../data/resortData';

export default function SideBookingWidget({ onReserve, setRoute, bookingState, setBookingState }) {
  const [selectedSuiteIdx, setSelectedSuiteIdx] = useState(0);

  const selectedSuite = SERENE_DATA.suites[selectedSuiteIdx] || SERENE_DATA.suites[0];
  const nights = 3;
  const subtotal = selectedSuite.pricePerNight * nights;

  const handleContinue = () => {
    onReserve(selectedSuite);
    setRoute('book');
  };

  return (
    <aside className="side-booking-widget">
      <p className="widget-badge-label">GLASSMORPHISM</p>
      <h3 className="widget-title">SECURE YOUR STAY</h3>

      {/* Step 1: Dates & Guests */}
      <div style={{ marginBottom: '1.2rem' }}>
        <div className="widget-step-header">
          <span>Step 1: Dates & Guests</span>
          <span style={{ color: 'var(--accent-gold)', fontSize: '0.8rem' }}>1/3</span>
        </div>

        <div className="widget-input-row">
          <input 
            type="date" 
            className="widget-input-box" 
            value={bookingState.checkIn} 
            onChange={(e) => setBookingState(prev => ({ ...prev, checkIn: e.target.value }))}
          />
          <input 
            type="date" 
            className="widget-input-box" 
            value={bookingState.checkOut}
            onChange={(e) => setBookingState(prev => ({ ...prev, checkOut: e.target.value }))}
          />
        </div>

        <div className="widget-input-row">
          <select 
            className="widget-input-box"
            value={bookingState.guests}
            onChange={(e) => setBookingState(prev => ({ ...prev, guests: parseInt(e.target.value, 10) }))}
          >
            <option value="1">1 Adult</option>
            <option value="2">2 Adults</option>
            <option value="4">4 Adults</option>
          </select>

          <select className="widget-input-box">
            <option value="0">0 Children</option>
            <option value="1">1 Child</option>
            <option value="2">2 Children</option>
          </select>
        </div>
      </div>

      {/* Step 2: Choose Suite */}
      <div style={{ marginBottom: '1.2rem' }}>
        <div className="widget-step-header">
          <span>Step 2: Choose Suite</span>
        </div>

        <div className="widget-suite-selector">
          {SERENE_DATA.suites.map((suite, idx) => (
            <div 
              key={suite.id}
              className={`widget-suite-option ${selectedSuiteIdx === idx ? 'selected' : ''}`}
              onClick={() => setSelectedSuiteIdx(idx)}
              title={suite.name}
            >
              {selectedSuiteIdx === idx ? <Check size={14} /> : `S${idx + 1}`}
            </div>
          ))}
        </div>
      </div>

      {/* Step 3: Confirmation */}
      <div>
        <div className="widget-step-header">
          <span>Step 3: Confirmation</span>
        </div>

        <div className="widget-total-row">
          <span style={{ fontSize: '0.88rem', color: 'var(--text-muted)' }}>Subtotal ({nights} nights)</span>
          <span>${subtotal.toLocaleString()}</span>
        </div>

        <button className="widget-btn" onClick={handleContinue}>
          Continue <ChevronRight size={16} style={{ display: 'inline', verticalAlign: 'middle' }} />
        </button>
      </div>
    </aside>
  );
}
