import React from 'react';
import './AboutSection.css';

const AboutSection = () => {
  return (
    <section className="about-section" id="studio">
      {/* Decorative curved line */}
      <svg className="about-curve" viewBox="0 0 800 400" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M0 50 Q200 50 300 150 T500 200 T700 100 T800 50" stroke="#f87171" strokeWidth="2" fill="none" strokeLinecap="round"/>
      </svg>

      <div className="about-container">
        {/* Top Block */}
        <div className="about-block block-top">
          <div className="about-text">
            <h2 className="about-title">
              Tomorrow should<br />
              be better than <span className="highlight-green">today</span>
            </h2>
            <p className="about-desc">
              We are a team of strategists, designers communicators, researchers. 
              Together, we believe that progress only happens when you refuse to play things safe.
            </p>
            <a href="#" className="read-more">
              Read more
              <span className="arrow">→</span>
            </a>
          </div>
          <div className="about-image-wrapper">
            <div className="image-shape shape-top">
              <img 
                src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=500&h=500&fit=crop" 
                alt="Team meeting" 
              />
            </div>
            <div className="shape-triangle triangle-1"></div>
          </div>
        </div>

        {/* Bottom Block */}
        <div className="about-block block-bottom">
          <div className="about-image-wrapper">
            <div className="image-shape shape-bottom">
              <img 
                src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=500&h=500&fit=crop" 
                alt="Team working" 
              />
            </div>
            <div className="shape-triangle triangle-2"></div>
          </div>
          <div className="about-text">
            <h2 className="about-title">
              See how we can<br />
              help you <span className="underline-accent">progress</span>
            </h2>
            <p className="about-desc">
              We add a layer of fearless insights and action that allows change makers 
              to accelerate their progress in areas such as brand, design digital, comms and social research.
            </p>
            <a href="#" className="read-more">
              Read more
              <span className="arrow">→</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
