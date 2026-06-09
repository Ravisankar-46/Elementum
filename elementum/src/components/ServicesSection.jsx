import React, { useState } from 'react';
import './ServicesSection.css';

const services = [
  {
    id: 1,
    category: 'Office of multiple interest content',
    title: 'Collaborative & partnership',
  },
  {
    id: 2,
    category: 'The hanger US Air force digital experimental',
    title: 'We talk about our weight',
  },
  {
    id: 3,
    category: 'Delta faucet content, social, digital',
    title: 'Piloting digital confidence',
  },
];

const ServicesSection = () => {
  const [hoveredId, setHoveredId] = useState(null);

  return (
    <section className="services-section" id="services">
      <div className="services-container">
        <h2 className="services-title">
          What we <span className="highlight-green">can</span><br />
          offer you!
        </h2>

        <div className="services-list">
          {services.map((service) => (
            <div 
              key={service.id}
              className={`service-item ${hoveredId === service.id ? 'hovered' : ''}`}
              onMouseEnter={() => setHoveredId(service.id)}
              onMouseLeave={() => setHoveredId(null)}
            >
              <div className="service-category">{service.category}</div>
              <div className="service-title-wrapper">
                <h3 className="service-title">{service.title}</h3>
                <span className="service-arrow">→</span>
              </div>
              <div className="service-line"></div>
            </div>
          ))}
        </div>
      </div>

      {/* Decorative elements */}
      <div className="services-decoration">
        <div className="deco-circle"></div>
        <div className="deco-abstract">
          <svg viewBox="0 0 100 100" fill="none">
            <circle cx="50" cy="50" r="40" fill="#eab308" opacity="0.8"/>
            <circle cx="60" cy="40" r="30" fill="#22c55e" opacity="0.6"/>
            <text x="50" y="55" textAnchor="middle" fill="#1f2937" fontSize="14" fontWeight="bold">HELLO</text>
          </svg>
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
