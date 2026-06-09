import React, { useState } from 'react';
import './TestimonialsSection.css';

const testimonials = [
  {
    id: 1,
    text: "Elementum delivered the site with in the timeline as they requested. In the end, the client found a 50% increase in traffic with in days since its launch. They also had an impressive ability to use technologies that the company hasn't used, which have also proved to be easy to use and reliable",
    author: "Sarah Johnson",
    role: "CEO, TechStart",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=80&h=80&fit=crop&crop=face"
  },
  {
    id: 2,
    text: "Working with Elementum was a game-changer for our brand. Their strategic approach and creative execution exceeded our expectations. The team's dedication to understanding our vision made all the difference.",
    author: "Michael Chen",
    role: "Marketing Director, InnovateCo",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&h=80&fit=crop&crop=face"
  }
];

const floatingAvatars = [
  { id: 1, img: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=80&h=80&fit=crop&crop=face', position: 'top-left', size: 'small' },
  { id: 2, img: 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?w=80&h=80&fit=crop&crop=face', position: 'left-mid', size: 'medium' },
  { id: 3, img: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=80&h=80&fit=crop&crop=face', position: 'left-bottom', size: 'small' },
  { id: 4, img: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=80&h=80&fit=crop&crop=face', position: 'right-top', size: 'small' },
  { id: 5, img: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=80&h=80&fit=crop&crop=face', position: 'right-mid', size: 'medium' },
  { id: 6, img: 'https://images.unsplash.com/photo-1633332755192-727a05c4013d?w=80&h=80&fit=crop&crop=face', position: 'right-bottom', size: 'large' },
];

const TestimonialsSection = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section className="testimonials-section">
      <div className="testimonials-container">
        {/* Floating Avatars */}
        {floatingAvatars.map((avatar) => (
          <div key={avatar.id} className={`floating-avatar ${avatar.position} size-${avatar.size}`}>
            <img src={avatar.img} alt="" />
          </div>
        ))}

        <div className="testimonials-content">
          <h2 className="testimonials-title">
            What our customer<br />
            says <span className="underline-accent">About Us</span>
          </h2>

          <div className="testimonial-card">
            <span className="quote-mark left">"</span>
            <p className="testimonial-text">{testimonials[activeIndex].text}</p>
            <span className="quote-mark right">"</span>
            
            <div className="testimonial-author">
              <img src={testimonials[activeIndex].avatar} alt={testimonials[activeIndex].author} />
              <div>
                <div className="author-name">{testimonials[activeIndex].author}</div>
                <div className="author-role">{testimonials[activeIndex].role}</div>
              </div>
            </div>
          </div>

          {/* Navigation dots */}
          <div className="testimonial-nav">
            {testimonials.map((_, idx) => (
              <button
                key={idx}
                className={`nav-dot ${idx === activeIndex ? 'active' : ''}`}
                onClick={() => setActiveIndex(idx)}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
