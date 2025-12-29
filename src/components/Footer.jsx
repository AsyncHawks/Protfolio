import React from 'react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import config from '../config';

export default function Footer() {
  return (
    <footer id="footer" className="pt-12 pb-12" style={{ background: 'rgba(10,14,39,0.95)', borderTop: '1px solid var(--primary-12)' }}>
      <div className="mx-auto w-[min(1200px,92vw)] px-6">
        <div className="grid md:flex md:items-center md:justify-between gap-6 mb-8">
          <div>
            <h3 className="text-xl font-extrabold" style={{ background: 'linear-gradient(135deg,var(--primary),var(--primary2))', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
              {config.site.name}
            </h3>
            <p style={{ color: 'var(--text-secondary)' }}>{config.site.role}</p>
          </div>

          <div className="flex gap-6">
            <a href="#about" className="font-semibold text-[var(--text-secondary)] hover:text-[var(--primary)] transition-colors">About</a>
            <a href="#services" className="font-semibold text-[var(--text-secondary)] hover:text-[var(--primary)] transition-colors">Services</a>
            <a href="#projects" className="font-semibold text-[var(--text-secondary)] hover:text-[var(--primary)] transition-colors">Projects</a>
            <a href="#contact" className="font-semibold text-[var(--text-secondary)] hover:text-[var(--primary)] transition-colors">Contact</a>
          </div>

        </div>

        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <p style={{ color: 'var(--text-tertiary)' }}>© {new Date().getFullYear()} {config.site.name}. All rights reserved.</p>

          <div className="flex gap-4">
            <a 
            href={config.links.github}
            target='_blank'
            aria-label="GitHub" 
            className="w-10 h-10 flex items-center justify-center rounded-full border hover:!bg-black hover:!text-white"
              style={{
                background: 'var(--primary-06)',
                border: '1px solid var(--primary-12)',
                color: 'var(--primary)'
              }}>
              <FaGithub />
            </a>
            <a
              href={config.links.linkedin}
              target='_blank'
              aria-label="LinkedIn"
              className="w-10 h-10 flex items-center justify-center rounded-full border bg-[var(--primary-06)] text-[var(--primary)] border-[var(--primary-12)] hover:bg-blue-600 hover:text-white"
            >
              <FaLinkedin />
            </a>



          </div>
        </div>
      </div>
    </footer>
  );
}
