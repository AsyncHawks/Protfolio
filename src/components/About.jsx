import React from 'react';
import Resume from './Resume.jsx';
import config from '../config';

export default function About() {
  const skills = config.skills.groups;

  return (
    <section id="about" className="py-16 bg-[linear-gradient(135deg,var(--bg2)_0%,rgba(20,24,41,0.8)_100%)]">
      <div className="mx-auto w-[min(1200px,92vw)] px-6">
        <div className="text-center mb-12">
          <span
            className="inline-block uppercase tracking-wider text-sm font-bold mb-3"
            style={{ color: 'var(--primary)' }}
          >
            Get to Know
          </span>
          <h2 className="text-3xl lg:text-4xl font-extrabold" style={{ background: 'linear-gradient(135deg,var(--primary),var(--primary2))', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
            About Me
          </h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 items-start">
          <div className="space-y-4">
            {config.about.introParagraphs.map((p, i) => (
              <p key={i} className="text-lg" style={{ color: 'var(--text-secondary)' }}>
                {p}
              </p>
            ))}
          </div>

          <div className='flex flex-col justify-center items-center'>
            <h3 className="text-xl font-bold mb-4" style={{ color: 'var(--primary)' }}>Technical Skills</h3>
            <div className="flex flex-col justify-center items-center gap-4">
              {skills.map((group, i) => (
                <div key={i} className="flex flex-wrap gap-3">
                  {group.map(skill => (
                    <span
                      key={skill}
                      className="px-4 py-2 rounded-full font-semibold text-sm"
                      style={{
                        background: 'var(--primary-06)',
                        border: '1px solid var(--primary-12)',
                        color: 'var(--primary)'
                      }}
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-8 justify-center flex">
          <Resume />
        </div>
      </div>
    </section>
  );
}
