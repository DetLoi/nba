import React, { useState, useEffect } from 'react';
import { Link as RouterLink, useLocation, useNavigate } from 'react-router-dom'; // For page routing
import './Header.css';
import NBALogo from '../assets/logo.png';
import { FaBars, FaInstagram } from 'react-icons/fa';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation(); // Get the current location
  const navigate = useNavigate(); // For programmatic navigation

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  useEffect(() => {
    const debounce = (func, delay) => {
      let timeoutId;
      return function () {
        const context = this;
        const args = arguments;
        clearTimeout(timeoutId);
        timeoutId = setTimeout(() => func.apply(context, args), delay);
      };
    };
  
    const handleScroll = debounce(() => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    }, 100); // Adjust the delay as needed
  
    window.addEventListener('scroll', handleScroll);
  
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  // Function to handle navigation to sections
  const handleSectionClick = (sectionId) => {
    setIsMenuOpen(false); // Close the menu
    if (location.pathname !== '/') {
      // If not on the Home page, navigate to Home first
      navigate('/', { state: { scrollTo: sectionId } }); // Pass the section ID as state
    } else {
      // If on the Home page, scroll to the section with offset
      const section = document.getElementById(sectionId);
      if (section) {
        const offset = 80; // Adjust this value based on your header height
        const sectionTop = section.offsetTop - offset;
        window.scrollTo({
          top: sectionTop,
          behavior: 'smooth',
        });
      }
    }
  };

  // Function to handle navigation to the Hero Section
  const handleHomeClick = () => {
    setIsMenuOpen(false); // Close the menu
    if (location.pathname !== '/') {
      // If not on the Home page, navigate to Home and scroll to the Hero Section
      navigate('/', { state: { scrollTo: 'hero-section' } }); // Pass the Hero Section ID as state
    } else {
      // If on the Home page, scroll to the Hero Section
      const section = document.getElementById('hero-section');
      if (section) {
        const offset = 100; // Adjust this value based on your header height
        const sectionTop = section.offsetTop - offset;
        window.scrollTo({
          top: sectionTop,
          behavior: 'smooth',
        });
      }
    }
  };

  return (
    <header className={isScrolled ? 'scrolled' : ''}>
      {/* Burger Menu Icon (Mobile) */}
      <div className="burger-menu" onClick={toggleMenu}>
        {isMenuOpen ? (
          <div className="close-icon">
            <div className="close-line line-1"></div>
            <div className="close-line line-2"></div>
          </div>
        ) : (
          <FaBars />
        )}
      </div>

      {/* Navigation Menu (center) */}
      <nav className={`nav-links ${isMenuOpen ? 'active' : ''}`}>
        <ul>
          <li>
            <RouterLink to="/" onClick={handleHomeClick}>
              Hjem
            </RouterLink>
          </li>
          <li>
            <a
              href="/#location-section"
              onClick={(e) => {
                e.preventDefault();
                handleSectionClick('location-section');
              }}
            >
              Lokation
            </a>
          </li>
         
          <li>
            <RouterLink
              to="/price"
              onClick={() => {
                setIsMenuOpen(false);
              }}
            >
              Pris
            </RouterLink>
          </li>
          <li>
            <a
              href="/#classes-section"
              onClick={(e) => {
                e.preventDefault();
                handleSectionClick('classes-section');
              }}
            >
              Hold
            </a>
          </li>
          <li>
            <a
              href="/#events-section"
              onClick={(e) => {
                e.preventDefault();
                handleSectionClick('events-section');
              }}
            >
              Events
            </a>
          </li>
        </ul>

        {/* Mobile-only extras inside menu */}
        <div className="nav-extra nav-extra-mobile">
          <a href="https://www.instagram.com/nordicbreakacademy/" target="_blank" rel="noopener noreferrer">
            <FaInstagram className="IG-icon" />
          </a>
          <RouterLink to="/signup" className="signup-button">
            Gratis prøvetime
          </RouterLink>
        </div>
      </nav>

      {/* Left: Logo */}
      <div className="logo-block">
        <div className={`logo ${isScrolled ? 'scrolled' : ''}`}>
          <RouterLink to="/" onClick={handleHomeClick}>
            <img src={NBALogo} alt="Nordic Break Academy Logo" />
          </RouterLink>
        </div>
      </div>

      {/* Right-side container: extras */}
      <div className="right-block">
        <div className="nav-extra nav-extra-desktop">
          <a href="https://www.instagram.com/nordicbreakacademy/" target="_blank" rel="noopener noreferrer">
            <FaInstagram className="IG-icon" />
          </a>
          <RouterLink to="/signup" className="signup-button">
            Gratis prøvetime
          </RouterLink>
        </div>
      </div>
    </header>
  );
};

export default Header;