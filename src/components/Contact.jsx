import React from 'react';
import './style.css';
import { FaEnvelope, FaPhone, FaLinkedin, FaGithub, FaTwitter } from 'react-icons/fa';
import config from '../config';

export default function Contact() {
  return (
    <section id="contact" className="contact-section">
      <div className="section-shell">
        <div className="section-heading reveal">
          <span className="section-label">Get in Touch</span>
          <h2>Contact</h2>
          <p>I'm always open to new opportunities and interesting conversations.</p>
        </div>

        <div className="contact-content">
          <div className="contact-methods reveal">
            <a href={`mailto:${config.links.email}`} className="contact-method">
              <FaEnvelope />
              <div>
                <h4>Email</h4>
                <p>{config.links.email}</p>
              </div>
            </a>
            {/* <a href="tel:+1234567890" className="contact-method">
              <FaPhone />
              <div>
                <h4>Phone</h4>
                <p>+1 (234) 567-890</p>
              </div>
            </a> */}
          </div>

          <div className="contact-socials reveal" style={{ animationDelay: '0.2s' }}>
            <h3>Connect With Me</h3>
            <div className="social-links">
              <a
                href={config.links.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="social-link hover:!bg-blue-600 hover:!text-white"
              >
                <FaLinkedin /> LinkedIn
              </a>
              <a
                href={config.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="social-link hover:!bg-black hover:!text-white"
              >
                <FaGithub /> GitHub
              </a>

              {/* <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="social-link">
                <FaTwitter /> Twitter
              </a> */}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

