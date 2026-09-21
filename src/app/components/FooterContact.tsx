'use client';

import React from 'react';
import AppLogo from '@/components/ui/AppLogo';

export default function FooterContact() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer id="contact" style={{ backgroundColor: 'var(--background)' }}>
      {/* CTA Section */}
      <div className="max-w-[1400px] mx-auto px-6 md:px-12 py-16 md:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">

          {/* Left: Big Tagline */}
          <div className="lg:col-span-5">
            <h2
              className="font-900 leading-tight"
              style={{
                fontSize: 'clamp(2rem, 5vw, 3.5rem)',
                fontWeight: 900,
                letterSpacing: '-0.03em',
                lineHeight: 1.05,
                color: 'var(--foreground)',
              }}
            >
              LET&apos;S{' '}
              <span style={{ color: 'var(--primary)' }}>SECURE</span>
              <br />
              A BETTER
              <br />
              TOMORROW.
            </h2>
          </div>

          {/* Center: Contact info */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <div>
              <p className="text-sm font-600 mb-1" style={{ fontWeight: 600, color: 'var(--foreground)' }}>
                Have a project, idea,
              </p>
              <p className="text-sm font-600 mb-1" style={{ fontWeight: 600, color: 'var(--foreground)' }}>
                or opportunity?
              </p>
              <p className="text-sm font-700" style={{ fontWeight: 700, color: 'var(--foreground)' }}>
                Let&apos;s connect!
              </p>
            </div>

            <div className="flex flex-col gap-3">
              {/* Email */}
              <a
                href="mailto:saniatrinovi09@gmail.com"
                className="flex items-center gap-3 text-sm transition-all duration-200 hover:gap-4 group"
                style={{ color: 'var(--foreground)' }}
              >
                <span
                  className="flex items-center justify-center w-8 h-8 rounded border"
                  style={{ borderColor: 'var(--border)', backgroundColor: 'var(--secondary)' }}
                >
                  <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                    <rect x="1" y="3" width="12" height="8" rx="1" stroke="currentColor" strokeWidth="1.2" fill="none"/>
                    <path d="M1 4l6 4 6-4" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round"/>
                  </svg>
                </span>
                <span
                  className="text-xs font-500 group-hover:underline"
                  style={{ color: 'var(--muted-foreground)', fontSize: '0.75rem' }}
                >
                  ketutsaniaa@gmail.com
                </span>
              </a>

              {/* GitHub */}
              <a
                href="https://github.com/haysaachan"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-sm transition-all duration-200 hover:gap-4 group"
                style={{ color: 'var(--foreground)' }}
              >
                <span
                  className="flex items-center justify-center w-8 h-8 rounded border"
                  style={{ borderColor: 'var(--border)', backgroundColor: 'var(--secondary)' }}
                >
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"/>
                  </svg>
                </span>
                <span
                  className="text-xs font-500 group-hover:underline"
                  style={{ color: 'var(--muted-foreground)', fontSize: '0.75rem' }}
                >
                  github.com/haysaachan
                </span>
              </a>

              {/* LinkedIn */}
              <a
                href="https://www.linkedin.com/in/ketut-sania-473903326/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-sm transition-all duration-200 hover:gap-4 group"
                style={{ color: 'var(--foreground)' }}
              >
                <span
                  className="flex items-center justify-center w-8 h-8 rounded border"
                  style={{ borderColor: 'var(--border)', backgroundColor: 'var(--secondary)' }}
                >
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                  </svg>
                </span>
                <span
                  className="text-xs font-500 group-hover:underline"
                  style={{ color: 'var(--muted-foreground)', fontSize: '0.75rem' }}
                >
                  linkedin.com/in/ketut-sania
                </span>
              </a>
            </div>
          </div>

          {/* Right: Shield decoration */}
          <div className="hidden lg:flex lg:col-span-2 justify-end">
            <div className="relative">
              <svg width="100" height="120" viewBox="0 0 100 120" fill="none" style={{ opacity: 0.12 }}>
                <path d="M50 5L10 20v35c0 28 18 52 40 58 22-6 40-30 40-58V20L50 5z" stroke="var(--foreground)" strokeWidth="2" fill="none"/>
                <path d="M35 60l10 10 20-20" stroke="var(--foreground)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              {/* Circuit lines decoration */}
              <svg
                className="absolute top-0 left-0"
                width="100"
                height="120"
                viewBox="0 0 100 120"
                fill="none"
                style={{ opacity: 0.08 }}
              >
                <path d="M20 80h15M35 80v20M80 80H65M65 80v20M20 40h-10M10 40v-20M80 40h10M90 40v-20" stroke="var(--primary)" strokeWidth="1" strokeLinecap="round"/>
                <circle cx="20" cy="80" r="2" fill="var(--primary)"/>
                <circle cx="80" cy="80" r="2" fill="var(--primary)"/>
                <circle cx="10" cy="40" r="2" fill="var(--primary)"/>
                <circle cx="90" cy="40" r="2" fill="var(--primary)"/>
              </svg>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom footer bar */}
      <div
        className="border-t"
        style={{ borderColor: 'var(--border)' }}
      >
        <div className="max-w-[1400px] mx-auto px-6 md:px-12 py-5 flex flex-col md:flex-row items-center justify-between gap-4">
          {/* Left: Logo + Name */}
          <div className="flex items-center gap-3">
            <AppLogo size={28} onClick={scrollToTop} />
            <span className="text-sm font-700 tracking-tight" style={{ fontWeight: 700, color: 'var(--foreground)' }}>
              KETUT SANIA
            </span>
          </div>

          {/* Center: Tagline */}
          <div className="flex items-center gap-3 text-xs" style={{ color: 'var(--muted-foreground)', letterSpacing: '0.1em' }}>
            <span className="uppercase font-600" style={{ fontWeight: 600 }}>CYBERSECURITY ENTHUSIAST</span>
            <span style={{ color: 'var(--primary)' }}>•</span>
            <span className="uppercase font-600" style={{ fontWeight: 600 }}>COMPUTER SYSTEMS STUDENT</span>
          </div>

          {/* Right: Copyright + Scroll to top */}
          <div className="flex items-center gap-4">
            <p className="text-xs" style={{ color: 'var(--muted-foreground)', fontSize: '0.7rem' }}>
              © 2026 Ketut Sania. All Rights Reserved.
            </p>
            <button
              onClick={scrollToTop}
              className="w-8 h-8 rounded-full border flex items-center justify-center transition-all duration-200 hover:scale-110"
              style={{ borderColor: 'var(--border)', color: 'var(--muted-foreground)' }}
              aria-label="Scroll to top"
            >
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                <path d="M6 10V2M2 6l4-4 4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}