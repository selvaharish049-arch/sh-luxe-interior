import React from 'react';
import { useNavigate } from 'react-router-dom';
import './ContactSection.css';

import ctaBg from '../assets/portfolio_townhouse.jpg';

const ContactSection = () => {
  const navigate = useNavigate();

  return (
    <section className="luxe-cta-wrapper" id="contact">
      <div className="luxe-cta-container">
        <div className="luxe-cta-bg-wrapper">
          <img src={ctaBg} alt="Luxury Architecture" className="luxe-cta-bg-img" />
          <div className="luxe-cta-overlay"></div>
        </div>

        <div className="luxe-cta-content">
          <div className="luxe-cta-left">
            <span className="luxe-cta-eyebrow">RESERVE LUXURY CONSULTATION</span>
            <h2 className="luxe-cta-title">Your ideal luxury interior is waiting for you!</h2>
            <button 
              className="luxe-gold-fill-btn luxe-cta-btn"
              onClick={() => navigate('/help')}
            >
              BOOK CONSULTATION →
            </button>
          </div>

          <div className="luxe-cta-right">
            <div className="luxe-cta-feature">
              <span className="luxe-cta-icon">🏢</span>
              <span>Executive Residences & Penthouses</span>
            </div>
            <div className="luxe-cta-feature">
              <span className="luxe-cta-icon">👑</span>
              <span>Personalized VIP Interior Architecture</span>
            </div>
            <div className="luxe-cta-feature">
              <span className="luxe-cta-icon">🛋️</span>
              <span>Bespoke Handcrafted Furniture</span>
            </div>
            <div className="luxe-cta-feature">
              <span className="luxe-cta-icon">🔑</span>
              <span>Turnkey Interior Project Execution</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
