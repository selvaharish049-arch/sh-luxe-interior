import React from 'react';
import { Link } from 'react-router-dom';
import './Bottom.css';

const Bottom = () => {
  return (
    <footer className="luxe-footer">
      <div className="luxe-footer-container">
        {/* LOGO & CROWN EMBLEM LEFT */}
        <div className="luxe-footer-brand">
          <svg className="luxe-footer-crown" width="28" height="28" viewBox="0 0 100 100" fill="none">
            <path d="M10 75 L20 30 L40 55 L50 20 L60 55 L80 30 L90 75 Z" fill="none" stroke="#c5a059" strokeWidth="6" strokeLinejoin="round" />
            <circle cx="20" cy="24" r="5" fill="#c5a059" />
            <circle cx="50" cy="14" r="5" fill="#c5a059" />
            <circle cx="80" cy="24" r="5" fill="#c5a059" />
            <line x1="10" y1="82" x2="90" y2="82" stroke="#c5a059" strokeWidth="6" strokeLinecap="round" />
          </svg>
          <div className="luxe-footer-brand-text">
            <span className="luxe-footer-title">SH LUXE</span>
            <span className="luxe-footer-sub">INTERIORS</span>
          </div>
        </div>

        {/* CENTER LINKS MATCHING REFERENCE */}
        <div className="luxe-footer-links">
          <Link to="/" className="luxe-footer-link">Home</Link>
          <Link to="/homedecor" className="luxe-footer-link">Products</Link>
          <a href="#services" className="luxe-footer-link">Services</a>
          <a href="#about" className="luxe-footer-link">About</a>
          <a href="#contact" className="luxe-footer-link">Contact</a>
        </div>

        {/* RIGHT SIDE SOCIAL ICONS & PHONE MATCHING REFERENCE */}
        <div className="luxe-footer-right">
          <div className="luxe-social-icons">
            <a href="https://telegram.org" target="_blank" rel="noreferrer" className="luxe-social-btn" title="Telegram">✈️</a>
            <a href="https://instagram.com" target="_blank" rel="noreferrer" className="luxe-social-btn" title="Instagram">📸</a>
            <a href="https://whatsapp.com" target="_blank" rel="noreferrer" className="luxe-social-btn" title="WhatsApp">💬</a>
          </div>

          <a href="tel:+916379183549" className="luxe-footer-phone">
            📞 +91 6379183549
          </a>
        </div>
      </div>

      <div className="luxe-footer-bottom-strip">
        <p>© 2015-2026 SH Luxe Interiors. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Bottom;