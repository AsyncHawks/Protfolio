import React, { useState } from 'react';
import config from '../config';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [hovered, setHovered] = useState(null);

  return (
    <nav
      className="fixed top-0 left-0 right-0 z-50"
      style={{ background: 'rgba(0,0,0,0.75)', backdropFilter: 'blur(8px)', borderBottom: '1px solid var(--primary-12)' }}
    >
      <div className="mx-auto w-[min(1200px,94vw)] flex items-center justify-between p-4">
        <a
          className="font-extrabold text-xl"
          href="#home"
          style={{
            background: 'linear-gradient(135deg,var(--primary),var(--primary2))',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent'
          }}
        >
          {config.site.name}
        </a>

        <button
          aria-label="Toggle menu"
          aria-expanded={isOpen}
          className="md:hidden px-3 py-1 rounded"
          onClick={() => setIsOpen(v => !v)}
          style={{ border: '2px solid var(--primary)', color: 'var(--primary)', background: 'transparent' }}
        >
          {isOpen ? '✕' : '☰'}
        </button>

        <ul
          className={`${isOpen ? 'flex' : 'hidden'} md:flex flex-col md:flex-row gap-6 items-center absolute md:static top-full left-0 w-full md:w-auto p-4 md:p-0`}
          style={{ zIndex: 60, background: isOpen ? 'rgba(0,0,0,0.75)' : 'transparent' }}
        >
          {['Services', 'About', 'Projects', 'Contact'].map(item => (
            <li key={item} className="w-full md:w-auto">
              <a
                href={`#${item.toLowerCase()}`}
                onClick={(e) => {
                  e.preventDefault();
                  setIsOpen(false);
                  const el = document.getElementById(item.toLowerCase());
                  if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }}
                onMouseEnter={() => setHovered(item)}
                onMouseLeave={() => setHovered(null)}
                className="font-semibold block text-center md:text-left"
                style={{ color: hovered === item ? 'var(--primary)' : 'var(--text-secondary)' }}
              >
                {item}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}
