import React from 'react';
import { FaWhatsapp, FaEnvelope } from 'react-icons/fa';
import config from '../config';

export default function Home() {
  return (
    <section
      id="home"
      className="pt-24 pb-16 min-h-screen flex items-center relative overflow-hidden bg-gray-100"
    >
      <div className="mx-auto w-[min(1200px,92vw)] px-6">
        <div className="grid lg:grid-cols-2 gap-8 items-center">
          <div className="flex flex-col items-center lg:items-start text-center lg:text-left space-y-6">
            <span
              className="inline-block px-4 py-1 rounded-full text-sm font-semibold"
              style={{
                // background: 'white',
                color: 'black',
                border: 'black 1px solid'
              }}
            >
              <span> {'</>'} </span> {config.site.welcomeLabel}
            </span>

            <h1 className="text-4xl lg:text-6xl font-extrabold leading-tight text-black">
              I'm <span className="text-[var(--primary)]">{config.site.name}</span>
            </h1>

            <p className="text-lg max-w-xl text-black">
              {config.site.tagline}
            </p>

            <div className="flex flex-wrap gap-4 justify-center lg:justify-start">
              <a
                href={`mailto:${config.links.email}`}
                className="inline-flex items-center gap-2 px-4 py-2  rounded-lg font-semibold"
                style={{ background: 'var(--primary)', color: 'black' }}
              >
                <FaEnvelope /> Email Me
              </a>

              <a
                href={config.links.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg font-semibold"
                style={{ background: 'var(--whatsapp)', color: 'black' }}
              >
                <FaWhatsapp /> WhatsApp
              </a>
            </div>
          </div>

          <div className="flex justify-center">
            <img src="/coding-animation.gif" alt={config.site.name} className="w-full h-auto max-w-xs md:max-w-md lg:max-w-lg object-cover" />
          </div>
        </div>
      </div>

      {/* radial accents implemented as positioned divs using color variables */}
      <div
        className="absolute -top-[28rem] -right-[28rem] w-[1000px] h-[1000px] rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, var(--primary-06) 0%, transparent 70%)' }}
      />
      <div
        className="absolute -bottom-[28rem] -left-[28rem] w-[1000px] h-[1000px] rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, var(--primary-06) 0%, transparent 70%)' }}
      />
    </section>
  );
}
