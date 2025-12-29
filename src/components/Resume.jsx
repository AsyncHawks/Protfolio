import React from 'react';
import './style.css';
import config from '../config';



const Resume = () => (
  <section id="resume" className="section-shell flex flex-col justify-center items-center gap-6">
      <span
        className="inline-block text-lg font-bold"
        style={{ color: 'var(--primary)' }}
      >
        Preview or download my latest CV.
      </span>

    <article className="card resume-card">
      <div className="resume-actions space-x-4">
        <a href={config.links.resume} target="_blank" rel="noreferrer" className="btn btn-secondary px-4 py-2"
          style={{ border: '1px solid var(--primary)' }}>
          View CV
        </a>
        <a href={config.links.resume} download className="btn btn-primary px-4 py-2">
          Download PDF
        </a>
      </div>

    </article>
  </section>
);

export default Resume;

