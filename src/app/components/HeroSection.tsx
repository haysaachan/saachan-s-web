'use client';

import React, { useEffect, useRef } from 'react';
import AppImage from '@/components/ui/AppImage';

export default function HeroSection() {
  const heroRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!heroRef.current) return;
      const { clientX, clientY } = e;
      const { innerWidth, innerHeight } = window;
      const mx = (clientX / innerWidth - 0.5) * 2;
      const my = (clientY / innerHeight - 0.5) * 2;
      const illustration = heroRef.current.querySelector('.hero-illustration') as HTMLElement;
      if (illustration) {
        illustration.style.transform = `translate(${mx * 6}px, ${my * 4}px)`;
      }
    };
    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <section
      ref={heroRef}
      id="home"
      className="relative min-h-screen flex flex-col pt-20 overflow-hidden"
      style={{ backgroundColor: 'var(--background)' }}
    >
      <div className="max-w-[1400px] mx-auto px-6 md:px-12 flex-1 flex flex-col w-full">
        <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 gap-4 items-center py-10 md:py-14">

          {/* Left: Scroll Down indicator */}
          <div className="hidden lg:flex lg:col-span-1 flex-col items-center gap-3 self-center">
            <span className="scroll-text">SCROLL DOWN</span>
            <div className="flex flex-col items-center gap-1 mt-1">
              <div className="w-px h-12 opacity-25" style={{ backgroundColor: 'var(--foreground)' }} />
              <svg width="10" height="16" viewBox="0 0 10 16" fill="none" className="opacity-35">
                <path d="M5 0v12M1 8l4 5 4-5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
          </div>

          {/* Center-Left: Text Content */}
          <div className="lg:col-span-4 flex flex-col gap-5 z-10">
            <div>
              <p
                className="text-xs font-bold tracking-[0.25em] uppercase mb-2"
                style={{ color: 'var(--primary)' }}
              >
                Hello, I&apos;m
              </p>
              <h1
                className="leading-none font-black"
                style={{
                  fontSize: 'clamp(4rem, 11vw, 8.5rem)',
                  letterSpacing: '-0.03em',
                  color: 'var(--foreground)',
                  lineHeight: 0.88,
                }}
              >
                KETUT<br />SANIA
              </h1>
              <p
                className="mt-4 text-xl md:text-2xl italic"
                style={{
                  color: 'var(--primary)',
                  fontFamily: 'Georgia, "Times New Roman", serif',
                  fontWeight: 400,
                }}
              >
                Cybersecurity Enthusiast
              </p>
            </div>

            <div className="w-10 h-0.5 mt-1" style={{ backgroundColor: 'var(--primary)' }} />

            <p
              className="text-sm leading-relaxed"
              style={{ color: 'var(--muted-foreground)', maxWidth: '300px' }}
            >
              I explore, learn, and secure digital systems.
              Passionate about cybersecurity, ethical hacking,
              and secure development.
            </p>

            <a
              href="#projects"
              className="btn-primary w-fit mt-1"
            >
              EXPLORE MY WORK
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </a>
          </div>

          {/* Center: Cartoon Illustration in polaroid-style frame */}
          <div className="lg:col-span-5 flex items-end justify-center relative">
            <div className="relative" style={{ width: '100%', maxWidth: '380px' }}>
              {/* Tape top-left */}
              <div
                className="absolute z-10"
                style={{
                  top: '-10px',
                  left: '50%',
                  transform: 'translateX(-50%) rotate(-2deg)',
                  width: '70px',
                  height: '22px',
                  backgroundColor: 'var(--primary)',
                  opacity: 0.55,
                  borderRadius: '2px',
                }}
              />

              {/* Photo frame */}
              <div
                className="relative overflow-hidden"
                style={{
                  backgroundColor: 'var(--secondary)',
                  border: '1.5px solid var(--border)',
                  borderRadius: '6px',
                  padding: '1.25rem 1.25rem 0 1.25rem',
                  boxShadow: '0 4px 24px rgba(0,0,0,0.07)',
                }}
              >
                <div
                  className="hero-illustration transition-transform duration-300"
                  style={{ willChange: 'transform' }}
                >
                  <AppImage
                    src="/assets/images/landing_page-1787303059538.png"
                    alt="Ketut Sania anime illustration, young woman with glasses in tan vest, bright friendly expression"
                    width={400}
                    height={480}
                    priority
                    className="w-full h-auto object-contain block"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Right: Badge column */}
          <div className="hidden lg:flex lg:col-span-2 flex-col items-end gap-10 self-center pr-2">
            {/* Shield + SECURE PROTECT GROW */}
            <div className="flex flex-col items-end gap-3">
              <svg width="36" height="44" viewBox="0 0 36 44" fill="none" style={{ opacity: 0.25 }}>
                <path d="M18 2L3 8v12c0 10 6.5 18.5 15 20.5C26.5 38.5 33 30 33 20V8L18 2z" stroke="var(--foreground)" strokeWidth="1.5" fill="none"/>
                <path d="M12 22l4 4 8-8" stroke="var(--foreground)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              <div className="flex flex-col items-end gap-1.5">
                <span
                  className="font-bold tracking-[0.22em] uppercase"
                  style={{ color: 'var(--muted-foreground)', fontSize: '0.6rem' }}
                >
                  SECURE
                </span>
                <div className="flex items-center gap-1.5">
                  <span style={{ color: 'var(--primary)', fontSize: '0.55rem', fontWeight: 700 }}>+</span>
                  <span
                    className="font-bold tracking-[0.22em] uppercase"
                    style={{ color: 'var(--muted-foreground)', fontSize: '0.6rem' }}
                  >
                    PROTECT
                  </span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span style={{ color: 'var(--primary)', fontSize: '0.55rem', fontWeight: 700 }}>+</span>
                  <span
                    className="font-bold tracking-[0.22em] uppercase"
                    style={{ color: 'var(--muted-foreground)', fontSize: '0.6rem' }}
                  >
                    GROW
                  </span>
                </div>
              </div>
            </div>

            {/* '26 Portfolio badge */}
            <div className="text-right">
              <div
                className="font-black leading-none"
                style={{
                  color: 'var(--foreground)',
                  fontSize: '3.8rem',
                  fontWeight: 900,
                  letterSpacing: '-0.04em',
                }}
              >
                
              </div>
              <div
                className="font-bold uppercase tracking-[0.28em]"
                style={{ color: 'var(--muted-foreground)', fontSize: '0.55rem' }}
              >
                
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* Bottom border */}
      <div className="w-full h-px" style={{ backgroundColor: 'var(--border)' }} />
    </section>
  );
}