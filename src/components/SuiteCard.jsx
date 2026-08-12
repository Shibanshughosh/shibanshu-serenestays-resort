import React from 'react';
import { motion } from 'framer-motion';
import { Users, Maximize, Star } from 'lucide-react';

export default function SuiteCard({ suite, onOpenModal, onReserve }) {
  return (
    <motion.div 
      className="suite-card"
      whileHover={{ y: -6 }}
      transition={{ duration: 0.25 }}
    >
      <div className="suite-image-wrapper">
        <img 
          src={suite.image} 
          alt={suite.name} 
          className="suite-image" 
          loading="lazy" 
          onError={(e) => {
            if (suite.fallbackImage) e.target.src = suite.fallbackImage;
          }}
        />
        <span className="badge badge-gold suite-badge-float">{suite.tag || 'Gold'}</span>
      </div>

      <div className="suite-content">
        <h3 className="suite-title font-serif">{suite.name}</h3>
        
        <div style={{ display: 'flex', gap: '0.8rem', fontSize: '0.82rem', color: 'var(--text-muted)', marginBottom: '0.8rem' }}>
          <span style={{ display: 'flex', alignItems: 'center', gap: '0.2rem' }}>
            <Users size={13} /> {suite.maxGuests} Guests
          </span>
          <span style={{ display: 'flex', alignItems: 'center', gap: '0.2rem' }}>
            <Maximize size={13} /> {suite.sizeSqFt} sq ft
          </span>
          <span style={{ display: 'flex', alignItems: 'center', gap: '0.2rem', color: '#B5966B', fontWeight: 600 }}>
            <Star size={13} fill="#C5A880" stroke="none" /> {suite.rating}
          </span>
        </div>

        <p className="suite-description" style={{ fontSize: '0.88rem', color: 'var(--text-muted)', marginBottom: '1rem', lineHeight: '1.4' }}>
          {suite.description}
        </p>

        <p className="suite-price-tag" style={{ marginTop: 'auto', marginBottom: '1rem' }}>
          from <span style={{ fontWeight: 700, fontSize: '1.25rem', color: 'var(--primary-olive)' }}>${suite.pricePerNight}</span> / night
        </p>

        <div style={{ display: 'flex', gap: '0.6rem' }}>
          <button 
            className="btn btn-outline" 
            onClick={() => onOpenModal(suite)} 
            style={{ flex: 1, padding: '0.65rem', borderRadius: 'var(--radius-sm)', fontSize: '0.88rem' }}
          >
            Details
          </button>
          <button 
            className="btn btn-gold" 
            onClick={() => onReserve(suite)} 
            style={{ flex: 1, padding: '0.65rem', borderRadius: 'var(--radius-sm)', fontSize: '0.88rem' }}
          >
            Reserve
          </button>
        </div>
      </div>
    </motion.div>
  );
}
