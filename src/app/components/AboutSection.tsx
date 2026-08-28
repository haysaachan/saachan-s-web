'use client';

import React from 'react';
import AppImage from '@/components/ui/AppImage';

const infoCards = [
  {
    icon: (
      <svg width="30" height="30" viewBox="0 0 30 30" fill="none">
        <path d="M15 4L4 9v6c0 6.5 4.5 12.5 11 14 6.5-1.5 11-7.5 11-14V9L15 4z" stroke="currentColor" strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M10 15l3.5 3.5 6-6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    title: 'EDUCATION',
    items: ['Computer Systems', 'STIKOM Bali', '2024 – Present'],
  },
  {
    icon: (
      <svg width="30" height="30" viewBox="0 0 30 30" fill="none">
        <path d="M15 4L4 9v6c0 6.5 4.5 12.5 11 14 6.5-1.5 11-7.5 11-14V9L15 4z" stroke="currentColor" strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
        <circle cx="15" cy="15" r="3" stroke="currentColor" strokeWidth="1.5" fill="none"/>
      </svg>
    ),
    title: 'FOCUS',
    items: ['Network Security', 'Penetration Testing', 'Secure Development', 'Digital Forensics'],
  },
  {
    icon: (
      <svg width="30" height="30" viewBox="0 0 30 30" fill="none">
        <rect x="4" y="6" width="22" height="15" rx="2" stroke="currentColor" strokeWidth="1.5" fill="none"/>
        <path d="M11 21v2M19 21v2M9 23h12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
        <path d="M10 13l2.5 2.5 5-5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    title: 'SKILLS',
    items: ['Linux', 'Wireshark', 'Burp Suite', 'Python', 'Nmap'],
  },
  {
    icon: (
      <svg width="30" height="30" viewBox="0 0 30 30" fill="none">
        <path d="M15 3l2.5 7h7.5l-6 4.5 2.5 7.5L15 18l-6.5 4 2.5-7.5L5 10h7.5L15 3z" stroke="currentColor" strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    title: 'CURRENTLY',
    items: ['Learning Every Day', 'Building Projects', 'Solving Challenges', 'Improving Skills'],
  },
];

export default function AboutSection() {
  return (
    <section
      id="about"
      className="py-16 md:py-24"
      style={{ backgroundColor: 'var(--background)' }}
    >
      <div className="max-w-[1400px] mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">

          {/* Left: ID Card */}
          <div className="lg:col-span-4 flex flex-col items-center lg:items-start">
            <div className="relative">
              {/* Brush stroke decoration behind card */}
              <div
                className="absolute pointer-events-none"
                style={{
                  left: '-20px',
                  top: '40%',
                  width: '140px',
                  height: '80px',
                  background: 'var(--primary)',
                  opacity: 0.12,
                  borderRadius: '50%',
                  filter: 'blur(20px)',
                  transform: 'rotate(-10deg)',
                }}
              />

              {/* Lanyard ring + strap */}
              <div className="flex justify-center mb-0">
                <div className="flex flex-col items-center">
                  <div
                    className="w-7 h-7 rounded-full border-4"
                    style={{
                      borderColor: '#B8A898',
                      backgroundColor: 'var(--secondary)',
                      boxShadow: '0 1px 4px rgba(0,0,0,0.12)',
                    }}
                  />
                  <div
                    className="w-1.5 h-5"
                    style={{ backgroundColor: 'var(--primary)', opacity: 0.7 }}
                  />
                </div>
              </div>

              {/* ID Card */}
              <div
                className="w-60 mx-auto relative overflow-hidden"
                style={{
                  backgroundColor: 'var(--card)',
                  border: '1.5px solid var(--border)',
                  borderRadius: '12px',
                  boxShadow: '0 8px 32px rgba(0,0,0,0.1), 0 2px 8px rgba(0,0,0,0.05)',
                }}
              >
                {/* Card top stripe */}
                <div
                  className="h-9 flex items-center justify-center"
                  style={{ backgroundColor: 'var(--primary)' }}
                >
                  <span
                    className="text-white text-xs font-bold tracking-[0.2em] uppercase"
                  >
                    STIKOM BALI
                  </span>
                </div>

                {/* Card body */}
                <div className="px-4 pt-4 pb-3 flex flex-col items-center gap-3">
                  {/* Photo */}
                  <div
                    className="w-28 h-28 rounded-lg overflow-hidden"
                    style={{
                      border: '2px solid var(--border)',
                      boxShadow: '0 2px 8px rgba(0,0,0,0.08)',
                    }}
                  >
                    <AppImage
                      src="/assets/images/photo_real-1787303084972.png"
                      alt="Ketut Sania, young woman with glasses, warm smile, professional student ID photo"
                      width={112}
                      height={112}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  {/* Name & title */}
                  <div className="text-center">
                    <p
                      className="font-black text-sm tracking-tight"
                      style={{ color: 'var(--foreground)', fontWeight: 800, letterSpacing: '-0.01em' }}
                    >
                      KETUT SANIA
                    </p>
                    <p
                      className="font-bold uppercase mt-0.5"
                      style={{
                        color: 'var(--primary)',
                        fontSize: '0.58rem',
                        letterSpacing: '0.12em',
                      }}
                    >
                      CYBERSECURITY ENTHUSIAST
                    </p>
                    <p
                      className="mt-1"
                      style={{ color: 'var(--muted-foreground)', fontSize: '0.65rem' }}
                    >
                      Computer Systems Student
                    </p>
                  </div>

                  {/* Barcode */}
                  <div className="flex items-end gap-px mt-1 pb-1">
                    {Array.from({ length: 30 })?.map((_, i) => (
                      <div
                        key={i}
                        style={{
                          display: 'inline-block',
                          height: i % 3 === 0 ? '26px' : i % 2 === 0 ? '18px' : '14px',
                          width: i % 5 === 0 ? '3px' : '1.5px',
                          backgroundColor: 'var(--foreground)',
                          opacity: 0.75,
                        }}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Content */}
          <div className="lg:col-span-8 flex flex-col gap-8">
            {/* Section header */}
            <div>
              <p
                className="font-bold tracking-[0.15em] mb-2"
                style={{ color: 'var(--primary)', fontSize: '0.75rem' }}
              >
                01
              </p>
              <h2
                className="font-black leading-none mb-4"
                style={{
                  fontSize: 'clamp(2rem, 5vw, 3.5rem)',
                  letterSpacing: '-0.03em',
                  color: 'var(--foreground)',
                }}
              >
                ABOUT ME
              </h2>
              <div className="w-10 h-0.5 mb-5" style={{ backgroundColor: 'var(--primary)' }} />
              <p
                className="text-sm leading-relaxed"
                style={{ color: 'var(--muted-foreground)', maxWidth: '480px' }}
              >
                I&apos;m a Computer Systems student who loves everything about cybersecurity.
                currently focusing on Security Operations (SOC), Penetration Testing, and OSINT.
                 I enjoy exploring how threats are detected, investigated, and understood through both offensive and defensive security. 
                 For me, cybersecurity is not just a skill — it&apos;s a mindset.
              </p>
            </div>

            {/* Info Cards Grid */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {infoCards?.map((card) => (
                <div
                  key={card?.title}
                  className="flex flex-col gap-3 p-5 transition-all duration-300"
                  style={{
                    backgroundColor: 'var(--card)',
                    border: '1.5px solid var(--border)',
                    borderRadius: '8px',
                  }}
                  onMouseEnter={e => {
                    (e.currentTarget as HTMLDivElement).style.borderColor = 'var(--primary)';
                    (e.currentTarget as HTMLDivElement).style.boxShadow = '0 4px 16px rgba(201,169,110,0.12)';
                  }}
                  onMouseLeave={e => {
                    (e.currentTarget as HTMLDivElement).style.borderColor = 'var(--border)';
                    (e.currentTarget as HTMLDivElement).style.boxShadow = 'none';
                  }}
                >
                  <div style={{ color: 'var(--primary)' }}>
                    {card?.icon}
                  </div>
                  <p
                    className="font-bold tracking-[0.15em] uppercase"
                    style={{ color: 'var(--foreground)', fontSize: '0.62rem' }}
                  >
                    {card?.title}
                  </p>
                  <ul className="flex flex-col gap-1">
                    {card?.items?.map((item) => (
                      <li
                        key={item}
                        className="text-xs leading-relaxed"
                        style={{ color: 'var(--muted-foreground)', fontSize: '0.72rem' }}
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>

      {/* Section divider */}
      <div className="mt-16 md:mt-24 w-full h-px" style={{ backgroundColor: 'var(--border)' }} />
    </section>
  );
}