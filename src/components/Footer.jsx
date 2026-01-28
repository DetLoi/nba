// src/components/Footer.jsx
import React from 'react';
import { FaInstagram } from 'react-icons/fa'; // Import Instagram icon from react-icons
import logo from '../assets/logo.png'; // Import the logo
import './Footer.css'; // Create this file for custom styles

const Footer = () => {
  return (
    <footer className="footer">
     

      <div className="footer-columns">
      
        
       <div className="footer-column">
       <div className="footer-logo">
        <img src={logo} alt="Nordic Break Academy Logo" />
      </div>
          </div>
        <div className="footer-column">
          <h3>Kontakt os</h3>
          <p>Nordic Break Academy</p>
          <p>Ajax Mini Klub,<br/> Bavnehøj Alle 30, Vesterbro,<br/>2450 København</p>
          <p>bboyworld9@hotmail.com</p>
          <p>CVR: 41113855
          </p>
          <a
            href="https://www.instagram.com/nordicbreakacademy"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram"
          >
            <FaInstagram size={24} />
          </a>
        </div>
       
       

      </div>

      <div className="footer-bottom">
        <p>&copy; {new Date().getFullYear()} Nordic Break Academy. Alle rettigheder forbeholdes.</p>
      </div>
    </footer>
  );
};

export default Footer;