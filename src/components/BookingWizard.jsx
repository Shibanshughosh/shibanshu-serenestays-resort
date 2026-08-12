import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, Printer, ArrowRight, ArrowLeft } from 'lucide-react';
import { SERENE_DATA } from '../data/resortData';

export default function BookingWizard({ selectedSuite, bookingState, setBookingState, showToast, setRoute }) {
  const [step, setStep] = useState(1);
  const [selectedAddOns, setSelectedAddOns] = useState([]);
  const [guestName, setGuestName] = useState('');
  const [guestEmail, setGuestEmail] = useState('');
  const [guestNotes, setGuestNotes] = useState('');
  const [confirmedBooking, setConfirmedBooking] = useState(null);

  const calculateNights = () => {
    const start = new Date(bookingState.checkIn);
    const end = new Date(bookingState.checkOut);
    const diffTime = Math.abs(end - start);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays > 0 ? diffDays : 1;
  };

  const currentSuite = selectedSuite || SERENE_DATA.suites[0];
  const nights = calculateNights();
  const suiteTotal = currentSuite.pricePerNight * nights;
  const addOnTotal = selectedAddOns.reduce((sum, item) => sum + item.price, 0);
  const tax = Math.round((suiteTotal + addOnTotal) * 0.12);
  const grandTotal = suiteTotal + addOnTotal + tax;

  const toggleAddOn = (addon) => {
    if (selectedAddOns.some(a => a.id === addon.id)) {
      setSelectedAddOns(selectedAddOns.filter(a => a.id !== addon.id));
    } else {
      setSelectedAddOns([...selectedAddOns, addon]);
    }
  };

  const handleConfirm = (e) => {
    e.preventDefault();
    const ref = 'SRN-' + Math.floor(100000 + Math.random() * 900000);
    const bookingRecord = {
      ref,
      guestName,
      guestEmail,
      suiteName: currentSuite.name,
      checkIn: bookingState.checkIn,
      checkOut: bookingState.checkOut,
      nights,
      guests: bookingState.guests,
      addOns: selectedAddOns.map(a => a.name),
      grandTotal
    };

    setConfirmedBooking(bookingRecord);
    localStorage.setItem('serene_last_booking', JSON.stringify(bookingRecord));
    showToast(`Reservation ${ref} confirmed!`);
  };

  return (
    <div className="container" style={{ paddingTop: '7rem', minHeight: '80vh', paddingBottom: '4rem' }}>
      <div className="booking-container">
        <div className="booking-header">
          <p style={{ color: 'var(--accent-gold)', textTransform: 'uppercase', fontSize: '0.8rem', letterSpacing: '0.15em', fontWeight: 700 }}>
            SERENESTAYS DIRECT RESERVATION
          </p>
          <h2 className="font-serif" style={{ color: 'var(--text-light)', marginTop: '0.2rem' }}>Secure Your Suite</h2>
          
          <div className="step-indicator">
            <div className={`step-node ${step === 1 ? 'active' : step > 1 ? 'completed' : ''}`}>1</div>
            <div className={`step-node ${step === 2 ? 'active' : step > 2 ? 'completed' : ''}`}>2</div>
            <div className={`step-node ${step === 3 ? 'active' : step > 3 ? 'completed' : ''}`}>3</div>
          </div>
        </div>

        <div className="booking-body">
          {confirmedBooking ? (
            <motion.div 
              style={{ textAlign: 'center', padding: '2rem 1rem' }}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
            >
              <div style={{ fontSize: '3.5rem', color: 'var(--accent-gold)', marginBottom: '0.5rem' }}>✨</div>
              <h2 className="font-serif" style={{ marginBottom: '0.5rem' }}>Reservation Confirmed!</h2>
              <p style={{ color: 'var(--text-muted)', marginBottom: '1.5rem' }}>
                Thank you {confirmedBooking.guestName}. Your luxury stay at SereneStays is secured.
              </p>
              
              <div style={{ background: 'var(--bg-cream)', padding: '1.5rem', borderRadius: 'var(--radius-md)', textAlign: 'left', maxWidth: '520px', margin: '0 auto 1.5rem auto', border: '1px solid var(--border-light)' }}>
                <p style={{ marginBottom: '0.4rem' }}><strong>Booking Reference:</strong> <span style={{ color: 'var(--primary-olive)', fontWeight: 700 }}>{confirmedBooking.ref}</span></p>
                <p style={{ marginBottom: '0.4rem' }}><strong>Suite:</strong> {confirmedBooking.suiteName}</p>
                <p style={{ marginBottom: '0.4rem' }}><strong>Dates:</strong> {confirmedBooking.checkIn} to {confirmedBooking.checkOut} ({confirmedBooking.nights} nights)</p>
                <p style={{ marginBottom: '0.4rem' }}><strong>Guests:</strong> {confirmedBooking.guests}</p>
                {confirmedBooking.addOns.length > 0 && (
                  <p style={{ marginBottom: '0.4rem' }}><strong>Add-Ons:</strong> {confirmedBooking.addOns.join(', ')}</p>
                )}
                <p style={{ marginTop: '0.8rem', paddingTop: '0.8rem', borderTop: '1px solid var(--border-light)', fontSize: '1.2rem', fontWeight: 700, color: 'var(--primary-olive)' }}>
                  Total Investment Paid: ${confirmedBooking.grandTotal}
                </p>
              </div>

              <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
                <button className="btn btn-primary" onClick={() => window.print()}>
                  <Printer size={16} /> Download Receipt (PDF)
                </button>
                <button className="btn btn-outline" onClick={() => setRoute('home')}>
                  Return Home
                </button>
              </div>
            </motion.div>
          ) : step === 1 ? (
            <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}>
              <h3 className="font-serif" style={{ marginBottom: '1rem' }}>Step 1: Confirm Stay & Dates</h3>
              
              <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', background: 'var(--bg-cream)', padding: '1.2rem', borderRadius: 'var(--radius-md)', marginBottom: '1.5rem', border: '1px solid var(--border-light)' }}>
                <img 
                  src={currentSuite.image} 
                  alt={currentSuite.name} 
                  style={{ width: '110px', height: '85px', objectFit: 'cover', borderRadius: 'var(--radius-sm)' }} 
                  onError={(e) => {
                    if (currentSuite.fallbackImage) e.target.src = currentSuite.fallbackImage;
                  }}
                />
                <div>
                  <h4 className="font-serif" style={{ fontSize: '1.4rem' }}>{currentSuite.name}</h4>
                  <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>${currentSuite.pricePerNight} per night · {currentSuite.view}</p>
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '1rem', marginBottom: '1.5rem' }}>
                <div>
                  <label className="search-label" style={{ display: 'block', marginBottom: '0.3rem' }}>Check-In Date</label>
                  <input 
                    type="date" 
                    className="search-input" 
                    value={bookingState.checkIn} 
                    onChange={(e) => setBookingState({ ...bookingState, checkIn: e.target.value })}
                    style={{ width: '100%', boxSizing: 'border-box', border: '1px solid var(--border-light)', padding: '0.6rem', borderRadius: 'var(--radius-sm)', background: '#FFF' }}
                  />
                </div>
                <div>
                  <label className="search-label" style={{ display: 'block', marginBottom: '0.3rem' }}>Check-Out Date</label>
                  <input 
                    type="date" 
                    className="search-input" 
                    value={bookingState.checkOut} 
                    onChange={(e) => setBookingState({ ...bookingState, checkOut: e.target.value })}
                    style={{ width: '100%', boxSizing: 'border-box', border: '1px solid var(--border-light)', padding: '0.6rem', borderRadius: 'var(--radius-sm)', background: '#FFF' }}
                  />
                </div>
                <div>
                  <label className="search-label" style={{ display: 'block', marginBottom: '0.3rem' }}>Guests</label>
                  <select 
                    className="search-input" 
                    value={bookingState.guests}
                    onChange={(e) => setBookingState({ ...bookingState, guests: parseInt(e.target.value, 10) })}
                    style={{ width: '100%', boxSizing: 'border-box', border: '1px solid var(--border-light)', padding: '0.6rem', borderRadius: 'var(--radius-sm)', background: '#FFF' }}
                  >
                    {[1, 2, 3, 4, 5, 6].map(g => (
                      <option key={g} value={g}>{g} Guests</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="cost-summary-box">
                <div className="cost-line">
                  <span>{currentSuite.name} ({nights} nights)</span> 
                  <span style={{ fontWeight: 600 }}>${suiteTotal}</span>
                </div>
                <div className="cost-line total">
                  <span>Estimated Accommodation Total</span> 
                  <span>${suiteTotal}</span>
                </div>
              </div>

              <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '2rem' }}>
                <button className="btn btn-primary" onClick={() => setStep(2)}>
                  Continue to Add-On Experiences <ArrowRight size={16} />
                </button>
              </div>
            </motion.div>
          ) : step === 2 ? (
            <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
              <h3 className="font-serif" style={{ marginBottom: '0.5rem' }}>Step 2: Enhance Your Stay</h3>
              <p style={{ marginBottom: '1.5rem' }}>Select curated luxury experiences to tailor your visit.</p>

              <div>
                {SERENE_DATA.addOns.map(addon => {
                  const isSelected = selectedAddOns.some(a => a.id === addon.id);
                  return (
                    <div 
                      key={addon.id}
                      className={`addon-card ${isSelected ? 'selected' : ''}`}
                      onClick={() => toggleAddOn(addon)}
                    >
                      <div>
                        <span className="badge" style={{ marginBottom: '0.3rem' }}>{addon.category}</span>
                        <h4 style={{ margin: '0.2rem 0', fontSize: '1.1rem' }}>{addon.name}</h4>
                        <p style={{ fontSize: '0.85rem', margin: 0 }}>{addon.description}</p>
                      </div>
                      <div style={{ textAlign: 'right' }}>
                        <span style={{ fontWeight: 700, color: 'var(--primary-olive)', fontSize: '1.1rem' }}>+${addon.price}</span>
                        <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', margin: 0 }}>{addon.unit}</p>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="cost-summary-box">
                <div className="cost-line"><span>Suite ({nights} nights)</span> <span style={{ fontWeight: 600 }}>${suiteTotal}</span></div>
                <div className="cost-line"><span>Add-On Experiences ({selectedAddOns.length})</span> <span style={{ fontWeight: 600 }}>+${addOnTotal}</span></div>
                <div className="cost-line total"><span>Total Stay Investment</span> <span>${suiteTotal + addOnTotal}</span></div>
              </div>

              <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '2rem' }}>
                <button className="btn btn-outline" onClick={() => setStep(1)}>
                  <ArrowLeft size={16} /> Back
                </button>
                <button className="btn btn-primary" onClick={() => setStep(3)}>
                  Proceed to Guest Intake <ArrowRight size={16} />
                </button>
              </div>
            </motion.div>
          ) : (
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
              <h3 className="font-serif" style={{ marginBottom: '0.5rem' }}>Step 3: Guest Details & Instant Booking</h3>
              <p style={{ marginBottom: '1.5rem' }}>Provide guest details to secure your reservation at SereneStays.</p>

              <form onSubmit={handleConfirm}>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1rem' }}>
                  <div>
                    <label className="search-label" style={{ display: 'block', marginBottom: '0.3rem' }}>Full Name *</label>
                    <input 
                      type="text" 
                      required 
                      placeholder="e.g. Lady Victoria Vance" 
                      className="search-input"
                      value={guestName}
                      onChange={(e) => setGuestName(e.target.value)}
                      style={{ width: '100%', boxSizing: 'border-box', border: '1px solid var(--border-light)', padding: '0.7rem', borderRadius: 'var(--radius-sm)', background: '#FFF' }}
                    />
                  </div>
                  <div>
                    <label className="search-label" style={{ display: 'block', marginBottom: '0.3rem' }}>Email Address *</label>
                    <input 
                      type="email" 
                      required 
                      placeholder="victoria@vance.com" 
                      className="search-input"
                      value={guestEmail}
                      onChange={(e) => setGuestEmail(e.target.value)}
                      style={{ width: '100%', boxSizing: 'border-box', border: '1px solid var(--border-light)', padding: '0.7rem', borderRadius: 'var(--radius-sm)', background: '#FFF' }}
                    />
                  </div>
                </div>

                <div style={{ marginBottom: '1.5rem' }}>
                  <label className="search-label" style={{ display: 'block', marginBottom: '0.3rem' }}>Special Dietary or Arrival Requests</label>
                  <textarea 
                    placeholder="e.g. Vegan breakfast, late check-in request..." 
                    className="search-input"
                    value={guestNotes}
                    onChange={(e) => setGuestNotes(e.target.value)}
                    style={{ width: '100%', boxSizing: 'border-box', border: '1px solid var(--border-light)', padding: '0.7rem', borderRadius: 'var(--radius-sm)', height: '80px', background: '#FFF' }}
                  ></textarea>
                </div>

                <div className="cost-summary-box">
                  <div className="cost-line"><span>{currentSuite.name} ({nights} nights)</span> <span style={{ fontWeight: 600 }}>${suiteTotal}</span></div>
                  <div className="cost-line"><span>Selected Add-Ons</span> <span style={{ fontWeight: 600 }}>+${addOnTotal}</span></div>
                  <div className="cost-line"><span>Resort Tax & Eco-Conservation Fee (12%)</span> <span style={{ fontWeight: 600 }}>+${tax}</span></div>
                  <div className="cost-line total"><span>Total Payable</span> <span>${grandTotal}</span></div>
                </div>

                <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '2rem' }}>
                  <button type="button" className="btn btn-outline" onClick={() => setStep(2)}>
                    <ArrowLeft size={16} /> Back
                  </button>
                  <button type="submit" className="btn btn-gold">
                    <ShieldCheck size={18} /> Complete Direct Reservation 🔒
                  </button>
                </div>
              </form>
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
}
