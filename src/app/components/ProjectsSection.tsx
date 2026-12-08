import React from 'react';

const projects = [
  {
    number: '01',
    url: 'https://web-security-header-cookie-checker-delta.vercel.app/',
    icon: (
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
        <rect x="4" y="4" width="24" height="18" rx="2" stroke="currentColor" strokeWidth="1.5" fill="none" />
        <path d="M10 22v4M22 22v4M8 26h16" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        <path d="M10 10l4 4-4 4M16 18h6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
    title: 'WEB SECURITY HEADER AND COOKIE CHECKER',
    description: 'Simple web tool to inspect HTTP security headers (CSP, X-Frame-Options, HSTS) and cookie attributes (HttpOnly, Secure, SameSite).',
    tags: ['NODE.JS', 'EXPRESS', 'HTTP HEADERS'],
    demoUrl: 'https://web-security-header-cookie-checker-delta.vercel.app/',
    githubUrl: 'https://github.com/haysaachan/web-security-header-cookie-checker',
  },
  {
    number: '02',
    icon: (
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
        <circle cx="16" cy="16" r="10" stroke="currentColor" strokeWidth="1.5" fill="none"/>
        <circle cx="16" cy="16" r="4" stroke="currentColor" strokeWidth="1.5" fill="none"/>
        <path d="M16 6v4M16 22v4M6 16h4M22 16h4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
        <path d="M8 8l2.5 2.5M21.5 21.5L24 24M8 24l2.5-2.5M21.5 10.5L24 8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
      </svg>
    ),
    title: 'NETWORK MONITORING SYSTEM',
    description: 'Real-time network monitoring with alert and log analysis.',
    tags: ['PYTHON', 'SCAPY', 'SNMP'],
  },
  {
    number: '03',
    icon: (
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
        <circle cx="16" cy="14" r="6" stroke="currentColor" strokeWidth="1.5" fill="none"/>
        <circle cx="16" cy="14" r="2" stroke="currentColor" strokeWidth="1.5" fill="none"/>
        <path d="M10 24c0-3.3 2.7-6 6-6s6 2.7 6 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
        <circle cx="16" cy="14" r="9" stroke="currentColor" strokeWidth="1" strokeDasharray="2 3" fill="none" opacity="0.4"/>
      </svg>
    ),
    title: 'DIGITAL FORENSICS ANALYZER',
    description: 'Tool for analyzing digital evidence and extracting artifacts.',
    tags: ['FORENSICS', 'AUTOPSY', 'DFIR'],
  },
  {
    number: '04',
    icon: (
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
        <rect x="10" y="6" width="12" height="8" rx="2" stroke="currentColor" strokeWidth="1.5" fill="none"/>
        <path d="M14 10h4M14 13h2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
        <rect x="6" y="16" width="20" height="12" rx="2" stroke="currentColor" strokeWidth="1.5" fill="none"/>
        <circle cx="16" cy="22" r="2" stroke="currentColor" strokeWidth="1.5" fill="none"/>
        <path d="M16 24v2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
      </svg>
    ),
    title: 'PASSWORD STRENGTH ANALYZER',
    description: 'Check and evaluate password strength and security.',
    tags: ['PYTHON', 'SECURITY'],
  },
  {
    number: '05',
    icon: (
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
        <rect x="6" y="10" width="20" height="16" rx="2" stroke="currentColor" strokeWidth="1.5" fill="none"/>
        <path d="M11 10V8a5 5 0 0110 0v2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" fill="none"/>
        <circle cx="16" cy="18" r="2" stroke="currentColor" strokeWidth="1.5" fill="none"/>
        <path d="M16 20v3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
      </svg>
    ),
    title: 'SECURE LOGIN SYSTEM',
    description: 'Secure authentication system with encryption and hashing.',
    tags: ['PHP', 'MYSQL', 'BCRYPT'],
  },
  {
    number: '06',
    icon: (
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
        <rect x="4" y="6" width="24" height="18" rx="2" stroke="currentColor" strokeWidth="1.5" fill="none"/>
        <path d="M4 10h24" stroke="currentColor" strokeWidth="1.5"/>
        <circle cx="7" cy="8" r="1" fill="currentColor"/>
        <circle cx="10" cy="8" r="1" fill="currentColor"/>
        <circle cx="13" cy="8" r="1" fill="currentColor"/>
        <path d="M10 15l2 2-2 2M14 19h6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    title: 'KALI LINUX AUTOMATION TOOL',
    description: 'Automation tool for penetration testing and enumeration.',
    tags: ['BASH', 'AUTOMATION'],
  },
];

export default function ProjectsSection() {
  return (
    <section
      id="projects"
      className="py-16 md:py-24"
      style={{ backgroundColor: 'var(--background)' }}
    >
      <div className="max-w-[1400px] mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">

          {/* Left: Section header */}
          <div className="lg:col-span-3 flex flex-col gap-4">
            <p className="section-number">02</p>
            <h2 className="text-section-title text-foreground">
              PROJECTS
            </h2>
            <div className="w-12 h-0.5" style={{ backgroundColor: 'var(--primary)' }} />
            <p className="text-sm leading-relaxed" style={{ color: 'var(--muted-foreground)' }}>
              Some of the cybersecurity projects I&apos;ve worked on.
            </p>
            <a href="#" className="btn-outline w-fit mt-4">
              View All Projects
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                <path d="M2 7h10M8 3l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </a>
          </div>

          {/* Right: Projects Grid */}
          {/* BENTO AUDIT: 6 cards, 3-col grid
              Row 1: [col-1: WebPentest cs-1] [col-2: NetworkMonitor cs-1] [col-3: DigitalForensics cs-1]
              Row 2: [col-1: PasswordAnalyzer cs-1] [col-2: SecureLogin cs-1] [col-3: KaliLinux cs-1]
              Placed 6/6 ✓ */}
          <div className="lg:col-span-9 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {projects?.map((project) => {
              const cardContent = (
                <>
                  {/* Number + Icon */}
                  <div className="flex items-start justify-between">
                    <div style={{ color: 'var(--primary)' }}>
                      {project?.icon}
                    </div>
                    <span
                      className="text-xs font-700"
                      style={{ color: 'var(--muted-foreground)', fontWeight: 700, fontSize: '0.65rem', letterSpacing: '0.1em' }}
                    >
                      {project?.number}
                    </span>
                  </div>
                  {/* Title */}
                  <h3
                    className="text-sm font-800 leading-tight"
                    style={{ fontWeight: 800, color: 'var(--foreground)', letterSpacing: '-0.01em' }}
                  >
                    {project?.title}
                  </h3>
                  {/* Description */}
                  <p
                    className="text-xs leading-relaxed flex-1"
                    style={{ color: 'var(--muted-foreground)', fontSize: '0.72rem' }}
                  >
                    {project?.description}
                  </p>
                  {/* Tags */}
                  <div className="flex flex-wrap gap-1.5 mt-auto pt-2">
                    {project?.tags?.map((tag) => (
                      <span key={tag} className="tag-badge">
                        {tag}
                      </span>
                    ))}
                  </div>
                </>
              );

              if (project?.url) {
                return (
                  <a
                    key={project?.number}
                    href={project.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="project-card block"
                  >
                    {cardContent}
                  </a>
                );
              }

              return (
                <div key={project?.number} className="project-card">
                  {cardContent}
                </div>
              );
            })}
          </div>
        </div>
      </div>
      {/* Section divider */}
      <div className="mt-16 md:mt-24 w-full h-px" style={{ backgroundColor: 'var(--border)' }} />
    </section>
  );
}