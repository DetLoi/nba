import React from 'react';
import './Events.css';
import EventBg1 from '../assets/event-bg-1.jpg';
import EventBg2 from '../assets/event-bg-2.jpg';

const Events = () => {
  return (
    <section id="events-section" className="events-section">
      <h2 className='logo-fontstyle'>VORES EVENTS</h2>
      <div className="events-container">
        {/* Nordic Break League Event */}
        <div 
          className="event-card" 
          style={{ backgroundImage: `linear-gradient(rgba(255, 255, 255, 0.1), rgba(255, 255, 255, 0.1)), url(${EventBg1})` }}
        >
          <div className="event-header">
            <h3>Nordic Break League</h3>
          </div>
          <p className="event-subtitle">Det største internationale breakdance-event i Danmark</p>
          <p className="event-description">
            Nordic Break League samler nogle af de mest talentfulde breakere fra hele verden til en uforglemmelig weekend fyldt med battles, shows og inspiration.
            Eventet afholdes én gang årligt og byder på intense konkurrencer, workshops og et unikt fællesskab på tværs af landegrænser.
          </p>
          
          <div className="event-highlights">
            <h4>🔥 Highlights:</h4>
            <ul>
              <li>Internationale battles og dommere</li>
              <li>Workshops med topdansere</li>
              <li>Live DJs og shows</li>
              <li>Publikum fra hele Norden</li>
            </ul>
          </div>
          
          {/* button removed per request */}
        </div>
        
        {/* Kidz Break League Event */}
        <div 
          className="event-card" 
          style={{ backgroundImage: `linear-gradient(rgba(255, 255, 255, 0.1), rgba(255, 255, 255, 0.1)), url(${EventBg2})` }}
        >
          <div className="event-header">
            <h3>Kidz Break League</h3>
          </div>
          <p className="event-subtitle">For de unge talenter – første skridt mod scenen</p>
          <p className="event-description">
            Kidz Break League er vores lokale turnering, hvor børn og unge breakere får mulighed for at prøve kræfter med konkurrencer i trygge og støttende rammer.
            Vi afholder turneringen flere gange årligt, og den er åben for både begyndere og øvede dansere.
          </p>
          
          <div className="event-highlights">
            <h4>🔥 Highlights:</h4>
            <ul>
              <li>Fokus på udvikling og fællesskab</li>
              <li>Sjove og motiverende battles</li>
              <li>Medaljer og anerkendelse for alle</li>
              <li>Perfekt for nye dansere</li>
            </ul>
          </div>
          
          {/* button removed per request */}
        </div>
      </div>
    </section>
  );
};

export default Events;