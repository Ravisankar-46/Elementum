import React, { useState } from 'react';
import './NewsletterSection.css';

const NewsletterSection = () => {
  const [email, setEmail] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Thank you for subscribing!');
    setEmail('');
  };

  return (
    <section className="newsletter-section" id="contact">
      {/* Decorative arrows */}
      <div className="newsletter-arrows">
        <svg viewBox="0 0 100 60" fill="none">
          <path d="M20 10 Q30 30 50 20 T80 40" stroke="#f87171" strokeWidth="2" fill="none" markerEnd="url(#arrowhead)"/>
          <path d="M40 5 Q50 25 70 15 T90 35" stroke="#f87171" strokeWidth="2" fill="none" markerEnd="url(#arrowhead)"/>
          <defs>
            <marker id="arrowhead" markerWidth="10" markerHeight="7" refX="9" refY="3.5" orient="auto">
              <polygon points="0 0, 10 3.5, 0 7" fill="#f87171"/>
            </marker>
          </defs>
        </svg>
      </div>

      <div className="newsletter-container">
        <h2 className="newsletter-title">
          Subscribe to<br />our newsletter
        </h2>
        <p className="newsletter-subtitle">
          To make your stay special and even more memorable
        </p>
        
        <form onSubmit={handleSubmit} className="newsletter-form">
          <button type="submit" className="subscribe-btn">
            Subscribe Now
          </button>
        </form>
      </div>

      {/* Decorative purple shape */}
      <div className="newsletter-shape"></div>
    </section>
  );
};

export default NewsletterSection;
