import React, { useState } from 'react';
import { BedDouble, Sparkles, Calendar, Menu, X, ShieldCheck } from 'lucide-react';

export default function Navbar({ currentRoute, setRoute }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems = [
    { id: 'home', label: 'Home', icon: Sparkles },
    { id: 'rooms', label: 'Suites & Villas', icon: BedDouble },
    { id: 'experiences', label: 'Experiences', icon: Calendar },
  ];

  const handleNavClick = (id) => {
    setRoute(id);
    setMobileOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className="navbar">
      <div className="container nav-container">
        <div className="nav-brand" onClick={() => handleNavClick('home')}>
          <div className="nav-logo-symbol">S</div>
          <span className="nav-title">SereneStays</span>
        </div>

        <button 
          className="mobile-menu-toggle" 
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle navigation"
        >
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>

        <ul className={`nav-links ${mobileOpen ? 'mobile-open' : ''}`}>
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <li key={item.id}>
                <button
                  className={`nav-link ${currentRoute === item.id ? 'active' : ''}`}
                  onClick={() => handleNavClick(item.id)}
                  style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}
                >
                  <Icon size={16} />
                  {item.label}
                </button>
              </li>
            );
          })}
          <li>
            <button 
              className="btn btn-gold" 
              onClick={() => handleNavClick('book')}
              style={{ padding: '0.6rem 1.4rem' }}
            >
              <ShieldCheck size={16} /> Direct Reserve 🔒
            </button>
          </li>
        </ul>
      </div>
    </header>
  );
}
