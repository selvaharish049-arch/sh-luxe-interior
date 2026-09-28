import React from 'react';
import { useNavigate } from 'react-router-dom';
import './OurVision.css';

import aboutImg from '../assets/portfolio_penthouse.jpg';

const OurVision = () => {
  const navigate = useNavigate();

  return (
    <section className="luxe-about-wrapper" id="about">
      <div className="luxe-about-container">
        {/* LEFT COLUMN: EDITORIAL TYPOGRAPHY MATCHING REFERENCE */}
        <div className="luxe-about-text-col">
          <span className="luxe-about-eyebrow">ABOUT COMPANY</span>
          <h2 className="luxe-about-title">
            SH Luxe Interiors — Symbol of Status, Comfort & Elegance.
          </h2>
          <p className="luxe-about-desc">
            We offer turnkey luxury home interior design for executive residences, modern penthouses, and bespoke architectural spaces. Our goal is to make every living space an enduring masterpiece of comfort and prestige.
          </p>
          <button 
            className="luxe-gold-btn luxe-about-btn"
            onClick={() => navigate('/help')}
          >
            LEARN MORE →
          </button>
        </div>

        {/* RIGHT COLUMN: LUXURY INTERIOR PREVIEW IMAGE */}
        <div className="luxe-about-img-col">
          <div className="luxe-about-img-wrapper">
            <img src={aboutImg} alt="Luxury Interior Architecture" className="luxe-about-img" />
            <div className="luxe-about-img-overlay"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default OurVision;
