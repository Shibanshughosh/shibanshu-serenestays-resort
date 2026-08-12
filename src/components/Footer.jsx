import React from 'react';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';

export default function Footer({ setRoute }) {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <h3 className="footer-title font-serif">SereneStays</h3>
            <p style={{ color: 'var(--text-light-muted)', fontSize: '0.9rem', marginBottom: '1.5rem' }}>
              An ultra-exclusive coastal rainforest sanctuary in Costa Rica. Designed for quiet luxury, organic gastronomy, and deep rejuvenation.
            </p>
            <p style={{ fontSize: '0.85rem', color: 'var(--accent-gold)', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
              <MapPin size={16} /> Baía das Tartarugas, Guanacaste, Costa Rica
            </p>
          </div>

          <div>
            <h4 style={{ color: 'var(--text-light)', marginBottom: '1rem' }}>Quick Links</h4>
            <ul className="footer-links">
              <li>
                <button className="footer-link" onClick={() => setRoute('home')}>Home Sanctuary</button>
              </li>
              <li>
                <button className="footer-link" onClick={() => setRoute('rooms')}>Suites & Villas</button>
              </li>
              <li>
                <button className="footer-link" onClick={() => setRoute('experiences')}>Thermal Spa & Dining</button>
              </li>
              <li>
                <button className="footer-link" onClick={() => setRoute('book')}>Direct Reservation Engine</button>
              </li>
            </ul>
          </div>

          <div>
            <h4 style={{ color: 'var(--text-light)', marginBottom: '1rem' }}>Direct Inquiries</h4>
            <ul className="footer-links" style={{ fontSize: '0.9rem' }}>
              <li style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-light-muted)' }}>
                <Phone size={14} /> +506 2654 8900
              </li>
              <li style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-light-muted)' }}>
                <Mail size={14} /> concierge@serenestays-resort.com
              </li>
              <li style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-light-muted)' }}>
                <Clock size={14} /> Concierge Service: 24/7
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© 2026 SereneStays Eco-Resort & Spa. All rights reserved. React 18 + Vite Portfolio Showcase Built with Freelance Workflow Suite.</p>
        </div>
      </div>
    </footer>
  );
}
