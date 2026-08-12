import React from 'react';
import { motion } from 'framer-motion';
import { SERENE_DATA } from '../data/resortData';

export default function Experiences({ onSelectExperience }) {
  return (
    <div className="container" style={{ paddingTop: '7rem', minHeight: '80vh', paddingBottom: '4rem' }}>
      <div className="section-header">
        <p className="section-subtitle">Immersive Luxury</p>
        <h2 className="section-title font-serif">Curated Resort Experiences</h2>
        <p>Elevate your stay with organic culinary dining, thermal hot springs, and marine eco-adventures.</p>
      </div>

      <div className="suites-grid">
        {SERENE_DATA.experiences.map((exp) => (
          <motion.div 
            key={exp.id}
            className="suite-card"
            whileHover={{ y: -6 }}
            transition={{ duration: 0.25 }}
          >
            <div className="suite-image-wrapper">
              <img 
                src={exp.image} 
                alt={exp.title} 
                className="suite-image" 
                loading="lazy" 
                onError={(e) => {
                  if (exp.fallbackImage) e.target.src = exp.fallbackImage;
                }}
              />
              <span className="badge badge-gold suite-badge-float">{exp.badge}</span>
            </div>
            <div className="suite-content">
              <span className="badge" style={{ alignSelf: 'flex-start', marginBottom: '0.5rem' }}>{exp.category}</span>
              <h3 className="suite-title font-serif">{exp.title}</h3>
              <p className="suite-description" style={{ fontSize: '0.88rem', color: 'var(--text-muted)', marginBottom: '1.2rem' }}>{exp.description}</p>
              <button 
                className="btn btn-outline" 
                onClick={onSelectExperience}
                style={{ marginTop: 'auto', width: '100%', borderRadius: 'var(--radius-sm)' }}
              >
                Reserve Experience
              </button>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
