import React, { useEffect } from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.jsx';
import './index.css';
import config from './config';

// Scroll reveal observer
function setupScrollReveal() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.style.animationPlayState = 'running';
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  });

  document.querySelectorAll('.reveal').forEach(el => {
    el.style.animationPlayState = 'paused';
    observer.observe(el);
  });
}

function hexToRgb(hex) {
  const h = hex.replace('#', '');
  const bigint = parseInt(h.length === 3 ? h.split('').map(c => c + c).join('') : h, 16);
  const r = (bigint >> 16) & 255;
  const g = (bigint >> 8) & 255;
  const b = bigint & 255;
  return `${r},${g},${b}`;
}

function applyTheme(theme) {
  const root = document.documentElement;
  const primaryRgb = hexToRgb(theme.primary);
  const whatsappRgb = hexToRgb(theme.whatsapp);
  root.style.setProperty('--bg1', theme.bg1);
  root.style.setProperty('--bg2', theme.bg2);
  root.style.setProperty('--primary', theme.primary);
  root.style.setProperty('--primary2', theme.primary2);
  root.style.setProperty('--text-primary', theme.textPrimary);
  root.style.setProperty('--text-secondary', theme.textSecondary);
  root.style.setProperty('--text-tertiary', theme.textTertiary);
  root.style.setProperty('--whatsapp', theme.whatsapp);
  root.style.setProperty('--linkedin', theme.linkedin);
  root.style.setProperty('--github', theme.github);
  root.style.setProperty('--email', theme.email);
  root.style.setProperty('--primary-06', `rgba(${primaryRgb},0.06)`);
  root.style.setProperty('--primary-08', `rgba(${primaryRgb},0.08)`);
  root.style.setProperty('--primary-12', `rgba(${primaryRgb},0.12)`);
  root.style.setProperty('--whatsapp-06', `rgba(${whatsappRgb},0.06)`);
  root.style.setProperty('--whatsapp-12', `rgba(${whatsappRgb},0.12)`);
}

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);

// Setup scroll reveal after mount
setTimeout(() => {
  applyTheme(config.theme);
  setupScrollReveal();
}, 100);
