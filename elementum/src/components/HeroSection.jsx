import React from 'react';
import './HeroSection.css';

const HeroSection = () => {
  return (
    <section className="hero">
      {/* Top decorative avatars removed for clean hero */}


      <div className="hero-content">
        <div className="hero-text-box">
          <h1 className="hero-title">
            The thinkers and<br />
            doers were <span className="highlight-pink">changing</span><br />
            the <span className="highlight-green">status</span> Quo with
          </h1>
          
          {/* Underline removed for a cleaner title */}

          {/* Title decorations removed for a cleaner layout */}
        </div>

        <p className="hero-subtitle">
          We are a team of strategists, designers communicators, researchers. Together, 
          we believe that progress only happens when you refuse to play things safe.
        </p>
      </div>

      {/* Bottom decorative avatars removed for clean hero */}

      {/* Decorative shapes */}
      <div className="shape shape-purple"></div>
      <div className="shape shape-pink"></div>
      <div className="curved-line left"></div>
    </section>
  );
};

export default HeroSection;
