import React, { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { Link as RouterLink } from 'react-router-dom';
import Slider from 'react-slick';
import Header from '../components/Header';
import Footer from '../components/Footer';
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';
import './Home.css';
import heroVideo from '../assets/Horisontal.mov'; // Update the path if needed
import Events from '../components/Events';

const Home = () => {
  const location = useLocation();
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);

  // Handle window resize to detect mobile view
  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 768);
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Scroll to section if location state is passed
  useEffect(() => {
    if (location.state?.scrollTo) {
      const sectionId = location.state.scrollTo;
      const section = document.getElementById(sectionId);
      if (section) {
        const offset = 80;
        const sectionTop = section.offsetTop - offset;
        window.scrollTo({
          top: sectionTop,
          behavior: 'smooth',
        });
      }
    }
  }, [location.state]);

  // Slider settings for hero section
  const sliderSettings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 5000,
    arrows: false,
    pauseOnHover: false,
  };

  // Slider settings for instructors carousel
  const instructorSliderSettings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 3000,
    arrows: true,
    pauseOnHover: false,
  };


  const instructors = ['Blaze', 'Emilio', 'David', 'Storm', 'Sarah'];

  return (
    <div>
      <Header />
      <main>
        {/* Hero Section */}
        <div id="hero-section" className="hero-section">
          <video 
            autoPlay 
            loop 
            muted 
            playsInline 
            className="hero-video"
          >
            <source src={heroVideo} type="video/mp4" />
            Your browser does not support the video tag.
          </video>
          <div className="hero-content">
            <h6>Velkommen til</h6>
            <h1 className='logo-fontstyle'>NORDIC BREAK ACADEMY</h1>
            <RouterLink to="/signup" className="cta-button">
              Tilmeld gratis prøvetime
            </RouterLink>
          </div>
        </div>

        {/* Location Section */}
        <section id="location-section" className="location-section">
          <h2 className='logo-fontstyle'>LOKATION</h2>
          <div className="location-content">
            <a
              href="https://www.google.com/maps/place/Bavneh%C3%B8j+Alle+30,+2450+K%C3%B8benhavn/@55.679845,12.541515,17z/data=!3m1!4b1!4m6!3m5!1s0x465253764030803b:0xf14e218d6e9d7f7a!8m2!3d55.679845!4d12.541515!16s%2Fg%2F11c2f4q5y1?entry=ttu"
              target="_blank"
              rel="noopener noreferrer"
            >
              <p>Ajax Mini Klub, Bavnehøj Alle 30, Vesterbro, 2450 København</p>
            </a>
            <div className="map-container">
              <iframe
                title="Nordic Break Academy Location"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2249.486894326418!2d12.541515315927654!3d55.67984498053415!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x465253764030803b%3A0xf14e218d6e9d7f7a!2sBavneh%C3%B8j%20Alle%2030%2C%202450%20K%C3%B8benhavn!5e0!3m2!1sen!2sdk!4v1698760000000!5m2!1sen!2sdk"
                width="100%"
                height="400"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>
          </div>
        </section>

        <section id="classes-section" className="classes-section">
  <h2 className='logo-fontstyle'>VORES HOLD</h2>
  <div className="classes-content">
    <div className="class-cards">
      <div className="class-card">
        <h3>Mandag</h3>
        <div className="class-time">17:00 - 18:00</div>
        <div className="class-level">Begynderhold</div>
      </div>
      <div className="class-card">
        <h3>Onsdag</h3>
        <div className="class-time">16:00 - 17:00</div>
        <div className="class-level">Begynderhold</div>
      </div>
    </div>
    <RouterLink to="/signup" className="cta-button">
            Tilmeld gratis prøvetime
          </RouterLink>
  </div>
</section>
          {/* Instructors Section */}
                <section id="instructors-section" className="instructors-section">
          <h2 className='logo-fontstyle'>INSTRUKTØRER</h2>
          {isMobile ? (
            // Mobile View: Slideshow
            <Slider {...instructorSliderSettings}>
              {instructors.map((name, index) => (
                <div key={index} className="instructor-card">
                  <h3>{name}</h3>
                </div>
              ))}
            </Slider>
          ) : (
            // Desktop View: Grid
            <div className="instructors-grid">
              {instructors.map((name, index) => (
                <div key={index} className="instructor-card">
                  <h3>{name}</h3>
                </div>
              ))}
            </div>
          )}
        </section>
      
        {/* Events Section */}
 <section>
  <Events/>
 </section>
      </main>
      <Footer />
    </div>
  );
};

export default Home;