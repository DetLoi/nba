import React, { useState } from 'react';
import emailjs from '@emailjs/browser';
import { toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import Lottie from 'lottie-react';
import loadingAnimation from '../assets/loading.json';
import './SignUp.css'; 
import Feedback from './Feedback';

const SignUp = () => {
  const [showFeedback, setShowFeedback] = useState(false);
  const [isUnder18, setIsUnder18] = useState(false);
  const [formErrors, setFormErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const validateForm = (formData) => {
    const errors = {};
    
    if (!formData.monday_selected && !formData.wednesday_selected) {
      errors.classes = 'Vælg mindst ét hold';
    }
    
    return errors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    const formData = {
      dancer_name: e.target.dancer_name.value,
      age: e.target.age.value,
      parent_name: isUnder18 ? e.target.parent_name.value : '',
      email_from: e.target.email_from.value,
      phone: e.target.phone.value,
      monday_selected: e.target.monday_class.checked,
      wednesday_selected: e.target.wednesday_class.checked,
      monday_text: e.target.monday_class.checked ? 'Mandag kl. 17:00–18:00' : '',
      wednesday_text: e.target.wednesday_class.checked ? 'Onsdag kl. 16:00–17:00' : '',
      comments: e.target.comments.value
    };
    
    const errors = validateForm(formData);
    setFormErrors(errors);
    
    if (Object.keys(errors).length > 0) {
      setIsSubmitting(false);
      toast.error('Ret venligst felterne markeret med fejl');
      return;
    }

    emailjs.send(
      'service_fmobcau',
      'template_514ycof',
      formData,
      'ZroE_4fI_1NVsOXSk'
    ).then(() => {
      return emailjs.send(
        'service_fmobcau',
        'template_whp8w9z',
        formData,
        'ZroE_4fI_1NVsOXSk'
      );
    }).then(
      () => {
        setIsSubmitting(false);
        setShowFeedback(true);
        window.scrollTo({ top: 0, behavior: 'smooth' });
      },
      (error) => {
        setIsSubmitting(false);
        toast.error('Der opstod en fejl. Prøv venligst igen.');
      }
    );
  };

  if (showFeedback) {
    return <Feedback onBack={() => setShowFeedback(false)} />;
  }

  return (
    <div className="signup-form">
      <h1>Tilmeld dig her og få en gratis prøvetime!</h1>
      <div className="sign-up-description">
        <p className='hvorfor'>
          <strong>Hvorfor Nordic Break Academy?</strong><br />
          • Professionelle og passionerede breakin instruktører.<br />
          • Et inspirerende og hyggeligt miljø.<br />
          • Mulighed for at udforske breakdance i stilens mest originale form.
        </p>
        <p>
          <strong>Hvad sker der efter tilmelding?</strong><br />
          • Du modtager en bekræftelses e-mail med praktiske informationer om din prøvetime.<br />
          • Vi sender dig dato, tidspunkt og alt, hvad du skal vide for at komme godt i gang.
        </p>
      </div>

      <div className="sign-up-col-2">
        <p>Udfyld formularen for at tilmelde dig - det er helt gratis og uforpligtende!</p>
        <form onSubmit={handleSubmit} noValidate>
          <input
            type="text"
            name="dancer_name"
            placeholder="Navn på danser"
            required
          />
          
          <input
            type="number"
            name="age"
            placeholder="Alder"
            required
            min="3"
            max="99"
          />
          
          <label className='white-text'>
            <input
              type="checkbox"
              checked={isUnder18}
              onChange={() => setIsUnder18(!isUnder18)}
            />
            Er danseren under 18 år?
          </label>
          
          {isUnder18 && (
            <input
              type="text"
              name="parent_name"
              placeholder="Navn på forælder"
            />
          )}
          
          <input
            type="email"
            name="email_from"
            placeholder="Email"
            required
          />
          
          <input
            type="tel"
            name="phone"
            placeholder="Telefonnummer"
            required
          />
          
          <div className="class-selection">
            <h4>Vælg hold:</h4>
            {formErrors.classes && <p className="error-message">{formErrors.classes}</p>}
            <label>
              <input type="checkbox" name="monday_class" value="Mandag kl. 17:00–18:00" />
              Mandag kl. 17:00–18:00
            </label>
            <label>
              <input type="checkbox" name="wednesday_class" value="Onsdag kl. 16:00–17:00" />
              Onsdag kl. 16:00–17:00
            </label>
          </div>
          
          <textarea
            name="comments"
            placeholder="Evt. kommentar (fx tidligere erfaring)"
            rows="3"
          />
          
          <button type="submit" disabled={isSubmitting}>
        {isSubmitting ? (
          <div className="button-loading">
            <Lottie 
              animationData={loadingAnimation} 
              loop={true} 
              style={{ height: 24, width: 24 }}
            />
          </div>
        ) : (
          'Tilmeld'
        )}
      </button>
        </form>
      </div>
    </div>
  );
};

export default SignUp;