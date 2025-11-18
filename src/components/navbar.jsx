import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import './navbar.css';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    // log mount and current route
    console.log('Navbar mounted. Current route:', location.pathname);

    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, [location]);

  return (
    <nav className={`nav ${scrolled ? 'nav--scrolled' : ''}`}>
      <div className="nav__brand">
        <Link to="/home" className="nav__logo">CALLme</Link>
      </div>

      <ul className="nav__links">
        <li><Link to="/home">Portfolio</Link></li>
        <li><Link to="/nothome">Services</Link></li>
        <li><Link to="/about">About</Link></li>
        <li><Link to="/contact">Contact</Link></li>
      </ul>

      <Link to="/contact" className="nav__cta">Hire Me</Link>
    </nav>
  );
}
