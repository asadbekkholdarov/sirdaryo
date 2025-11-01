'use client';

import { useState } from 'react';
import { Navbar } from '@/components/navbar';
import { Footer } from '@/components/footer';
import { ContactSection } from '@/components/contact-section';
import { translations, type Language } from '@/lib/translations';

export default function HomePage() {
  const [language, setLanguage] = useState<Language>('en');
  const t = translations[language];

  const sectors = [
    {
      name: t.nav.sectors.it,
      icon: '💻',
      href: '/sectors/it',
      description: t.home.technologyAndInnovation,
    },
    {
      name: t.nav.sectors.textile,
      icon: '🧵',
      href: '/sectors/textile',
      description: t.home.fashionAndManufacturing,
    },
    {
      name: t.nav.sectors.tourism,
      icon: '✈️',
      href: '/sectors/tourism',
      description: t.home.travelAndHospitality,
    },
    {
      name: t.nav.sectors.automotive,
      icon: '🚗',
      href: '/sectors/automotive',
      description: t.home.automotiveIndustry,
    },
    {
      name: t.nav.sectors.agriculture,
      icon: '🌾',
      href: '/sectors/agriculture',
      description: t.home.agricultureAndFood,
    },
  ];

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navbar currentLanguage={language} onLanguageChange={setLanguage} />

      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-primary to-primary/80 text-primary-foreground py-20 md:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <div className="space-y-6">
              <h1 className="text-4xl md:text-5xl font-bold leading-tight">
                {t.home.title}
              </h1>
              <p className="text-xl md:text-2xl font-light opacity-95">
                {t.home.subtitle}
              </p>
              <p className="text-base opacity-85 max-w-md">
                {t.home.globalText}
              </p>
              <button className="bg-accent text-accent-foreground px-8 py-3 rounded-lg font-semibold hover:opacity-90 transition-opacity">
                {t.home.joinButton}
              </button>
            </div>

            {/* Right - Globus Placeholder */}
            <div className="hidden md:flex justify-center">
              <img
                src="/globe-world-international.jpg"
                alt="Global Conference"
                className="rounded-lg"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 4 Big Logos Section */}
      <section className="py-16 bg-card border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-center text-3xl font-bold text-foreground mb-12">
            {t.home.partners}
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              {
                src: 'https://www.khorezminvest.uz/assets/raqamli-texnologiyalar-logo-B5R0AZTa.png',
                alt: 'Raqamli Texnologiyalar',
              },
              {
                src: 'https://www.khorezminvest.uz/assets/investitsiya-C68hPUIZ.png',
                alt: 'Investitsiya',
              },
              {
                src: 'https://www.khorezminvest.uz/assets/it-park-4_u90L5C.png',
                alt: 'IT Park',
              },
              {
                src: 'https://www.khorezminvest.uz/assets/hokimiyat-logo-BkowK9WF.png',
                alt: 'Khorezm Invest',
              },
            ].map((partner, i) => (
              <div
                key={i}
                className="bg-background rounded-lg p-8 flex items-center justify-center border border-border hover:border-primary transition-colors"
              >
                <img
                  src={partner.src}
                  alt={partner.alt}
                  className="max-h-24 object-contain"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Countries Flags Section */}
      <section className="py-16 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-center text-3xl font-bold text-foreground mb-12">
            {t.home.countriesRepresented}
          </h2>

          <div className="grid grid-cols-5 md:grid-cols-8 lg:grid-cols-10 gap-3">
            {[
              'uz',
              'ru',
              'cn',
              'us',
              'gb',
              'de',
              'fr',
              'jp',
              'in',
              'kr',
              'it',
              'es',
              'pl',
              'se',
              'dk',
              'pt',
              'nl',
              'be',
              'at',
              'ch',
              'fi',
              'no',
              'gr',
              'tr',
              'sa',
            ].map((code, idx) => (
              <div
                key={idx}
                className="aspect-square rounded-lg bg-card border border-border flex items-center justify-center hover:scale-105 hover:border-primary transition-all cursor-pointer"
              >
                <img
                  src={`https://flagcdn.com/w80/${code}.png`}
                  alt={code.toUpperCase()}
                  className="w-15 h-10 object-cover rounded"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Sectors Section */}
      <section className="py-16 bg-card border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-center text-3xl font-bold text-foreground mb-4">
            {t.home.sectors}
          </h2>
          <p className="text-center text-foreground/75 mb-12 max-w-2xl mx-auto">
            {t.home.sectorsDescription}
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
            {sectors.map((sector, idx) => (
              <a
                key={idx}
                href={sector.href}
                className="bg-background rounded-lg p-6 border border-border hover:border-primary hover:shadow-lg transition-all text-center group"
              >
                <div className="text-4xl mb-4">{sector.icon}</div>
                <h3 className="text-lg font-bold text-foreground mb-2 group-hover:text-primary transition-colors">
                  {sector.name}
                </h3>
                <p className="text-sm text-foreground/75">
                  {sector.description}
                </p>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <ContactSection language={language} />

      {/* Footer */}
      <Footer language={language} />
    </div>
  );
}
