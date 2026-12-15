import React from 'react';
import Banner from './Banner';
import HomeDecor from './HomeDecor';
import Portfolio from './Portfolio';
import Material from './Material';
import OurServices from './OurServices';
import CarpentryToolsShowcase from './CarpentryToolsShowcase';
import Bottom from './Bottom';
import CustomerReviews from './CustomerReviews';
import { useScrollReveal } from '../utils/luxury3D';

const RevealBlock = ({ children }) => {
  const [ref, isRevealed] = useScrollReveal(0.08);
  return (
    <div ref={ref} className={`reveal-section ${isRevealed ? 'is-revealed' : ''}`}>
      {children}
    </div>
  );
};

const Home = ({ isLoggedIn, userRole }) => {
  return (
    <div>
      <Banner />
      <RevealBlock>
        <HomeDecor />
      </RevealBlock>
      <RevealBlock>
        <Portfolio isLoggedIn={isLoggedIn} userRole={userRole} />
      </RevealBlock>
      <RevealBlock>
        <Material />
      </RevealBlock>
      <RevealBlock>
        <OurServices />
      </RevealBlock>
      <CarpentryToolsShowcase />
      <RevealBlock>
        <CustomerReviews isLoggedIn={isLoggedIn} userRole={userRole} />
      </RevealBlock>
      <Bottom />
    </div>
  );
};

export default Home;