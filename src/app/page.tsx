import React from 'react';
import HeroSection from './components/HeroSection';
import AboutSection from './components/AboutSection';
import ProjectsSection from './components/ProjectsSection';
import CertificatesSection from './components/CertificatesSection';
import FooterContact from './components/FooterContact';
import Header from '@/components/Header';

export default function HomePage() {
  return (
    <main className="min-h-screen" style={{ backgroundColor: 'var(--background)' }}>
      <Header />
      <HeroSection />
      <AboutSection /> 
      <ProjectsSection />
      <CertificatesSection />
      <FooterContact />
    </main>
  );
}