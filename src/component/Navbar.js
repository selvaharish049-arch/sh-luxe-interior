import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import SearchComponent from './SearchComponent';
import './Navbar.css';

const productCategories = [
  { id: 'explore-sofa', title: 'Sofa', icon: '🛋️', path: '/product/explore-sofa' },
  { id: 'explore-bed', title: 'Bed', icon: '🛏️', path: '/product/explore-bed' },
  { id: 'explore-dining', title: 'Dining', icon: '🪑', path: '/product/explore-dining' },
  { id: 'explore-tvunit', title: 'TV Unit', icon: '📺', path: '/product/explore-tvunit' },
  { id: 'explore-coffeetable', title: 'Coffee Table', icon: '☕', path: '/product/explore-coffeetable' },
  { id: 'explore-mattress', title: 'Mattress', icon: '🛌', path: '/product/explore-mattress' },
  { id: 'explore-wardrobe', title: 'Wardrobe', icon: '🚪', path: '/product/explore-wardrobe' },
  { id: 'explore-sofacumbed', title: 'Sofa Cum Bed', icon: '🛋️', path: '/product/explore-sofacumbed' },
  { id: 'explore-bookshelf', title: 'Bookshelf', icon: '📚', path: '/product/explore-bookshelf' },
  { id: 'explore-study', title: 'Study Workspace', icon: '💻', path: '/product/explore-study' }
];

const Navbar = ({ isLoggedIn, userRole, currentUser, onLogout, onLoginClick, cartCount, onCartClick }) => {
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const [showProductsDropdown, setShowProductsDropdown] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [hasOrderUpdate, setHasOrderUpdate] = useState(false);
  const [unreadCount, setUnreadCount] = useState(0);
  const navigate = useNavigate();

  useEffect(() => {
    const checkNotification = () => {
      if (userRole === 'admin' || !isLoggedIn) {
        setHasOrderUpdate(false);
        setUnreadCount(0);
        return;
      }
      try {
        const userStr = localStorage.getItem('luxe_user');
        if (!userStr) return;
        const user = JSON.parse(userStr);
        const custEmail = user?.email ? user.email.toLowerCase().trim() : '';
        const custPhone = user?.phone ? user.phone.trim() : '';

        const storedNotifs = localStorage.getItem('luxe_customer_notifications');
        if (storedNotifs) {
          const notifMap = JSON.parse(storedNotifs);
          const myNotifs = (custEmail && notifMap[custEmail]) || (custPhone && notifMap[custPhone]) || [];
          if (Array.isArray(myNotifs) && myNotifs.length > 0) {
            setHasOrderUpdate(true);
            setUnreadCount(myNotifs.length);
            return;
          }
        }
      } catch (e) {}
    };

    checkNotification();
    window.addEventListener('orderStatusUpdated', checkNotification);
    return () => window.removeEventListener('orderStatusUpdated', checkNotification);
  }, [userRole, currentUser, isLoggedIn]);

  const handleProfileClick = () => {
    if (!isLoggedIn) {
      onLoginClick();
    } else {
      setShowProfileMenu(prev => !prev);
    }
  };

  return (
    <nav className="luxe-navbar">
      {/* 1. TOP ANNOUNCEMENT BAR */}
      <div className="luxe-top-strip">
        <div className="luxe-top-strip-inner">
          <span className="luxe-tag-gold">CRAFTSMANSHIP. VISION. LEGACY.</span>
          <div className="luxe-top-strip-right">
            <Link to="/track" className="luxe-top-link">
              📦 Track Order {hasOrderUpdate && <span className="luxe-notif-dot">{unreadCount}</span>}
            </Link>
            <span>|</span>
            <Link to="/help" className="luxe-top-link">❓ Concierge & Help</Link>
          </div>
        </div>
      </div>

      {/* 2. MAIN NAVIGATION HEADER ROW */}
      <div className="luxe-main-nav">
        {/* BRAND LOGO WITH CROWN EMBLEM */}
        <div className="luxe-logo" onClick={() => navigate('/')}>
          <svg className="luxe-crown-svg" width="32" height="32" viewBox="0 0 100 100" fill="none">
            <path d="M10 75 L20 30 L40 55 L50 20 L60 55 L80 30 L90 75 Z" fill="none" stroke="#c5a059" strokeWidth="6" strokeLinejoin="round" />
            <circle cx="20" cy="24" r="5" fill="#c5a059" />
            <circle cx="50" cy="14" r="5" fill="#c5a059" />
            <circle cx="80" cy="24" r="5" fill="#c5a059" />
            <line x1="10" y1="82" x2="90" y2="82" stroke="#c5a059" strokeWidth="6" strokeLinecap="round" />
          </svg>
          <div className="luxe-brand-text">
            <span className="luxe-brand-title">SH LUXE</span>
            <span className="luxe-brand-sub">INTERIORS</span>
          </div>
        </div>

        {/* CENTER LINKS: HOME | PRODUCTS (10 CATEGORIES DROPDOWN) | ABOUT | SERVICES | CONTACT */}
        <div className={`luxe-nav-links ${mobileMenuOpen ? 'open' : ''}`}>
          <Link to="/" className="luxe-nav-item active" onClick={() => setMobileMenuOpen(false)}>HOME</Link>
          
          {/* PRODUCTS WITH 10 CATEGORIES DROPDOWN */}
          <div 
            className="luxe-nav-dropdown-wrapper"
            onMouseEnter={() => setShowProductsDropdown(true)}
            onMouseLeave={() => setShowProductsDropdown(false)}
          >
            <div 
              className="luxe-nav-item luxe-dropdown-trigger"
              onClick={() => navigate('/homedecor')}
            >
              PRODUCTS <span className="luxe-arrow">▾</span>
            </div>

            {showProductsDropdown && (
              <div className="luxe-products-dropdown">
                <div className="luxe-dropdown-header">
                  <span>EXPLORE OUR 10 LUXURY COLLECTIONS</span>
                  <Link to="/homedecor" className="luxe-view-all-link">VIEW ALL →</Link>
                </div>
                <div className="luxe-dropdown-grid">
                  {productCategories.map((item) => (
                    <div 
                      key={item.id}
                      className="luxe-dropdown-card"
                      onClick={() => {
                        setShowProductsDropdown(false);
                        setMobileMenuOpen(false);
                        navigate(item.path);
                      }}
                    >
                      <span className="luxe-dropdown-icon">{item.icon}</span>
                      <span className="luxe-dropdown-title">{item.title}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          <a href="#services" className="luxe-nav-item" onClick={() => setMobileMenuOpen(false)}>SERVICES</a>
          <a href="#about" className="luxe-nav-item" onClick={() => setMobileMenuOpen(false)}>ABOUT</a>
          <a href="#contact" className="luxe-nav-item" onClick={() => setMobileMenuOpen(false)}>CONTACT</a>
        </div>

        {/* RIGHT CONTROLS: PHONE PILL | SEARCH | CART | ACCOUNT */}
        <div className="luxe-right-controls">
          {/* PHONE PILL BUTTON MATCHING REFERENCE */}
          <a href="tel:+916379183549" className="luxe-phone-pill">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
            </svg>
            <span>+91 6379183549</span>
          </a>

          {/* SEARCH */}
          <div className="luxe-search-mini">
            <SearchComponent />
          </div>

          {/* CART BADGE */}
          <div className="luxe-icon-btn" onClick={onCartClick} title="Shopping Cart">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#ffffff" strokeWidth="1.8">
              <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"></path>
              <line x1="3" y1="6" x2="21" y2="6"></line>
              <path d="M16 10a4 4 0 0 1-8 0"></path>
            </svg>
            {cartCount > 0 && <span className="luxe-cart-badge">{cartCount}</span>}
          </div>

          {/* ACCOUNT PROFILE / ADMIN */}
          <div className="luxe-account-wrapper">
            <button className="luxe-icon-btn" onClick={handleProfileClick} title="Account Portal">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#c5a059" strokeWidth="1.8">
                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
                <circle cx="12" cy="7" r="4"></circle>
              </svg>
            </button>

            {isLoggedIn && showProfileMenu && (
              <div className="luxe-profile-dropdown">
                <div className="luxe-user-info">
                  <p className="luxe-role">{userRole === 'admin' ? 'Administrator' : 'VIP Client'}</p>
                  <p className="luxe-email">{currentUser?.email || currentUser?.name || 'client@luxe.com'}</p>
                </div>
                {userRole === 'admin' && (
                  <Link to="/admin" className="luxe-dropdown-btn" onClick={() => setShowProfileMenu(false)}>
                    ⚙️ Admin Control Panel
                  </Link>
                )}
                <button 
                  className="luxe-dropdown-btn logout" 
                  onClick={() => {
                    setShowProfileMenu(false);
                    onLogout();
                  }}
                >
                  🚪 Sign Out
                </button>
              </div>
            )}
          </div>

          {/* MOBILE HAMBURGER TOGGLE */}
          <button 
            className="luxe-mobile-toggle" 
            onClick={() => setMobileMenuOpen(prev => !prev)}
          >
            <span></span>
            <span></span>
            <span></span>
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;