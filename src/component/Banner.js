import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './Banner.css';

import slide1 from '../assets/collection_banner_room.jpg';
import slide2 from '../assets/portfolio_penthouse.jpg';
import slide3 from '../assets/portfolio_townhouse.jpg';

import cardSofa from '../assets/collection_sofa.jpg';
import cardKitchen from '../assets/portfolio_apartment.jpg';
import cardBedroom from '../assets/portfolio_townhouse.jpg';

const bannerSlides = [
  {
    eyebrow: 'EXCLUSIVE LUXURY INTERIORS',
    title: 'SH LUXE INTERIORS',
    desc: 'Handcrafted bespoke furniture and luxury architectural space planning for extraordinary living.',
    buttonText: 'EXPLORE COLLECTIONS →',
    img: slide1,
    path: '/homedecor'
  },
  {
    eyebrow: 'GERMAN ENGINEERING & CRAFTSMANSHIP',
    title: 'MODULAR KITCHENS & SUITES',
    desc: 'Precision crafted kitchen architecture and premium storage solutions made for modern homes.',
    buttonText: 'VIEW KITCHENS →',
    img: slide2,
    path: '/product/explore-dining'
  },
  {
    eyebrow: 'TAILORED ARCHITECTURE & WOODWORK',
    title: 'ELEGANT LIVING SPACES',
    desc: 'Transforming residences with royal craftsmanship and personalized luxury interior decor.',
    buttonText: 'BOOK CONSULTATION →',
    img: slide3,
    path: '/help'
  }
];

const quickCards = [
  {
    id: 1,
    title: 'MODERN SOFAS & SEATING',
    subtitle: 'EXPLORE',
    img: cardSofa,
    path: '/product/explore-sofa'
  },
  {
    id: 2,
    title: 'GERMAN MODULAR KITCHENS',
    subtitle: 'EXPLORE',
    img: cardKitchen,
    path: '/product/explore-dining'
  },
  {
    id: 3,
    title: 'BESPOKE BEDROOM SUITES',
    subtitle: 'EXPLORE',
    img: cardBedroom,
    path: '/product/explore-wardrobe'
  }
];

const Banner = () => {
  const [currentSlideIndex, setCurrentSlideIndex] = useState(0);
  const navigate = useNavigate();

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlideIndex((prev) => (prev + 1) % bannerSlides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const slide = bannerSlides[currentSlideIndex];

  const handlePrev = () => {
    setCurrentSlideIndex((prev) => (prev === 0 ? bannerSlides.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrentSlideIndex((prev) => (prev + 1) % bannerSlides.length);
  };

  return (
    <div className="luxe-hero-wrapper">
      {/* 1. HERO SLIDER SECTION MATCHING TOP REFERENCE */}
      <div className="luxe-hero-container">
        <div className="luxe-hero-bg-image-wrapper">
          <img 
            src={slide.img} 
            alt={slide.title} 
            className="luxe-hero-bg-img"
          />
          <div className="luxe-hero-gradient-overlay"></div>
        </div>

        <div className="luxe-hero-content">
          <span className="luxe-hero-eyebrow">{slide.eyebrow}</span>
          <h1 className="luxe-hero-title">{slide.title}</h1>
          <p className="luxe-hero-desc">{slide.desc}</p>
          
          <button 
            className="luxe-gold-btn luxe-hero-cta"
            onClick={() => navigate(slide.path)}
          >
            {slide.buttonText}
          </button>
        </div>

        {/* SLIDE COUNTER & NAVIGATION ARROWS AT BOTTOM RIGHT */}
        <div className="luxe-hero-controls">
          <span className="luxe-hero-counter">
            0{currentSlideIndex + 1} / 0{bannerSlides.length}
          </span>
          <div className="luxe-hero-arrows">
            <button className="luxe-arrow-btn" onClick={handlePrev} title="Previous Slide">«</button>
            <button className="luxe-arrow-btn" onClick={handleNext} title="Next Slide">»</button>
          </div>
        </div>
      </div>

      {/* 2. THREE QUICK PREVIEW SHOWCASE CARDS STRIP MATCHING REFERENCE MIDDLE ROW */}
      <div className="luxe-quick-cards-wrapper">
        <div className="luxe-quick-cards-grid">
          {quickCards.map((card) => (
            <div 
              key={card.id} 
              className="luxe-quick-card"
              onClick={() => navigate(card.path)}
            >
              <div className="luxe-quick-card-img-wrapper">
                <img src={card.img} alt={card.title} className="luxe-quick-card-img" />
                <div className="luxe-quick-card-overlay"></div>
              </div>
              <div className="luxe-quick-card-info">
                <h4 className="luxe-quick-card-title">{card.title}</h4>
                <div className="luxe-quick-card-action">
                  <span>{card.subtitle}</span>
                  <span className="luxe-gold-arrow-icon">→</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Banner;