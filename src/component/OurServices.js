import React from 'react';
import './OurServices.css';

const servicesData = [
  {
    id: 1,
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#c5a059" strokeWidth="1.6">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
        <path d="M9 12l2 2 4-4"></path>
      </svg>
    ),
    title: 'Only Premium Materials',
    sub: 'Certified Wood & Teak'
  },
  {
    id: 2,
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#c5a059" strokeWidth="1.6">
        <circle cx="12" cy="12" r="10"></circle>
        <polyline points="12 6 12 12 16 14"></polyline>
      </svg>
    ),
    title: 'Fast Consultation',
    sub: 'Quick Design Quotes'
  },
  {
    id: 3,
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#c5a059" strokeWidth="1.6">
        <path d="M2 4l3 12h14l3-12-6 7-4-5-4 5-6-7z"></path>
      </svg>
    ),
    title: 'Personalized Design',
    sub: 'Bespoke Architecture'
  },
  {
    id: 4,
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#c5a059" strokeWidth="1.6">
        <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
      </svg>
    ),
    title: 'Pristine Finish',
    sub: '5-Year Guarantee'
  },
  {
    id: 5,
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#c5a059" strokeWidth="1.6">
        <path d="M3 18v-6a9 9 0 0 1 18 0v6"></path>
        <path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3zM3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z"></path>
      </svg>
    ),
    title: 'VIP Concierge',
    sub: '24/7 Priority Assistance'
  }
];

const OurServices = () => {
  return (
    <div className="luxe-features-wrapper" id="services">
      <div className="luxe-features-container">
        {servicesData.map((item) => (
          <div key={item.id} className="luxe-feature-box">
            <div className="luxe-feature-icon-wrapper">
              {item.icon}
            </div>
            <div className="luxe-feature-text">
              <h5 className="luxe-feature-title">{item.title}</h5>
              <span className="luxe-feature-sub">{item.sub}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default OurServices;
