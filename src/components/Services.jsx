import React from 'react';
import './style.css';
import config from '../config';

export default function Services() {
  const services = config.services;

  return (
    <section id="services" className="services-section">
      <div className="section-shell">
        <div className="section-heading reveal">
          <span className="section-label">What I Offer</span>
          <h2>Services</h2>
        </div>

        <div className="services-grid">
          {services.map((service, i) => (
            <article key={i} className="service-card reveal" style={{ animationDelay: `${i * 0.1}s` }}>
              <div className="service-number">{String(i + 1).padStart(2, '0')}</div>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
              <div className="tech-stack">
                {service.tech.map(tech => (
                  <span key={tech} className="tech-tag">{tech}</span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
