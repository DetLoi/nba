import React, { useEffect } from 'react';
import { Link as RouterLink } from 'react-router-dom'; // Import RouterLink for navigation
import Header from '../components/Header';
import Footer from '../components/Footer';
import SignUpForm from '../components/SignUp'; // Import the SignUp component
import './SignUpPage.css'; // Import the CSS file

const SignUpPage = () => {
  // Scroll to the top of the page when the component mounts
  useEffect(() => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth', // Smooth scrolling
    });
  }, []);

  return (
    <div>
      <Header />
      <main className="signup-page">
        {/* "Tilbage til forsiden" button */}
        <RouterLink to="/" className="back-to-home-button">
        Tilbage
        </RouterLink>
        <SignUpForm className="signup-form-component"/>
      </main>
      <Footer />
    </div>
  );
};

export default SignUpPage;