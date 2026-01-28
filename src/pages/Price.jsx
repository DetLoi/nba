import React from 'react';
import { Link as RouterLink } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';
import './Home.css';

const Price = () => {
  return (
    <div>
      <Header />
      <main>
        <section className="pricing-section">
          <h2 className="logo-fontstyle">PRIS</h2>
          <div className="pricing-content">
            <h1>Månedlig abonnement</h1>
            <div className="pricing-flex">
              <h3>450</h3>
              <h6>DKK/md.</h6>
            </div>
          </div>
          <RouterLink to="/signup" className="cta-button">
            Tilmeld gratis prøvetime
          </RouterLink>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Price;

