import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Sparkles, CheckCircle2 } from 'lucide-react';

export default function SuiteModal({ suite, onClose, onReserve }) {
  if (!suite) return null;
  const [selectedImg, setSelectedImg] = useState(suite.image);

  return (
    <AnimatePresence>
      <div className="modal-overlay" onClick={onClose}>
        <motion.div 
          className="modal-content"
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9 }}
          onClick={(e) => e.stopPropagation()}
        >
          <button className="modal-close" onClick={onClose} aria-label="Close modal">
            <X size={20} />
          </button>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
            <div>
              <img 
                src={selectedImg} 
                alt={suite.name} 
                onError={(e) => {
                  if (suite.fallbackImage) e.target.src = suite.fallbackImage;
                }}
                style={{ width: '100%', height: '280px', objectFit: 'cover', borderRadius: 'var(--radius-md)', marginBottom: '1rem' }} 
              />
              <div style={{ display: 'flex', gap: '0.5rem', overflowX: 'auto' }}>
                {suite.gallery.map((img, idx) => (
                  <img 
                    key={idx}
                    src={img} 
                    alt="" 
                    onClick={() => setSelectedImg(img)}
                    style={{ 
                      width: '80px', 
                      height: '60px', 
                      objectFit: 'cover', 
                      borderRadius: 'var(--radius-sm)', 
                      cursor: 'pointer',
                      border: selectedImg === img ? '2px solid var(--accent-gold)' : '2px solid transparent'
                    }} 
                  />
                ))}
              </div>
            </div>

            <div>
              <span className="badge badge-gold" style={{ marginBottom: '0.5rem' }}>{suite.tag}</span>
              <h2 className="font-serif" style={{ marginBottom: '0.5rem' }}>{suite.name}</h2>
              <p style={{ color: 'var(--accent-gold)', fontSize: '1.5rem', fontWeight: 700, marginBottom: '1rem' }}>
                ${suite.pricePerNight} <span style={{ fontSize: '0.9rem', color: 'var(--text-muted)', fontWeight: 400 }}>/ night</span>
              </p>
              <p style={{ marginBottom: '1.5rem' }}>{suite.description}</p>
              
              <h4 style={{ marginBottom: '0.8rem', fontFamily: 'var(--font-body)', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                <Sparkles size={18} color="var(--accent-gold)" /> Suite Luxury Amenities
              </h4>
              <ul style={{ listStyle: 'none', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.6rem', marginBottom: '2rem', fontSize: '0.9rem' }}>
                {suite.amenities.map((item, idx) => (
                  <li key={idx} style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                    <CheckCircle2 size={16} color="var(--accent-sage)" /> {item}
                  </li>
                ))}
              </ul>
              
              <button 
                className="btn btn-gold" 
                style={{ width: '100%' }}
                onClick={() => {
                  onClose();
                  onReserve(suite);
                }}
              >
                Book This Suite Now
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
