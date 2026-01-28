// src/components/Feedback.jsx
import React from 'react';
import './Feedback.css'; // Optional: Create this file for custom styles

const Feedback = ({ onBack }) => {
  return (
    <div className="feedback-container">
      <h2>Tak for din tilmelding! 🎉</h2>
      <p>
        Vi har modtaget din anmodning om en gratis prøvetime hos Nordic Break Academy, og vi glæder os til at se dig!
      </p>
      <p>
        <strong>Hvad sker der nu?</strong><br />
        • Du vil modtage en e-mail med praktiske informationer om din prøvetime, herunder dato, tidspunkt og, hvad du skal medbringe.<br />
        • Har du spørgsmål eller brug for yderligere information, er du velkommen til at kontakte os på <strong>Bboyworld9@hotmail.com</strong>.
      </p>
      <p>Vi ser frem til at danse sammen med dig!</p>

      {/* Tilbage-knap */}
      <button onClick={onBack} className="back-button">
        Tilbage til tilmeldingsformularen
      </button>
    </div>
  );
};

export default Feedback;