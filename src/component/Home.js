import React from 'react';
import Banner from './Banner';
import OurServices from './OurServices';
import OurVision from './OurVision';
import HomeDecor from './HomeDecor';
import ContactSection from './ContactSection';
import Bottom from './Bottom';

const Home = ({ isLoggedIn, userRole }) => {
  return (
    <div className="luxe-homepage-wrapper" style={{ backgroundColor: '#0a0a0c', minHeight: '100vh' }}>
      {/* 1. HERO SLIDER & 3 QUICK PREVIEW SHOWCASE CARDS */}
      <Banner />

      {/* 2. 5-ICON VALUE FEATURES BAR */}
      <OurServices />

      {/* 3. EDITORIAL BRAND ABOUT SECTION */}
      <OurVision />

      {/* 4. PRODUCT CATALOG GRID WITH LIVE API SYNC */}
      <HomeDecor />

      {/* 5. CTA CONSULTATION BANNER */}
      <ContactSection />

      {/* 6. DARK LUXURY FOOTER */}
      <Bottom />
    </div>
  );
};

export default Home;