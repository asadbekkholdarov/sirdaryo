"use client"

import { useState } from "react"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { ContactSection } from "@/components/contact-section"
import { translations, type Language } from "@/lib/translations"

export default function ITPage() {
  const [language, setLanguage] = useState<Language>("en")
  const t = translations[language]

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navbar currentLanguage={language} onLanguageChange={setLanguage} />

      {/* Hero Section */}
      <section className="bg-gradient-to-r from-primary to-primary/80 text-primary-foreground py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">💻 {t.itSector.title}</h1>
          <p className="text-xl opacity-90 max-w-2xl mx-auto">{t.itSector.subtitle}</p>
        </div>
      </section>

      {/* Content Section 1: Image Left, Text Right */}
      <section className="py-16 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div className="rounded-lg overflow-hidden">
              <img src="/technology-it-software-development.jpg" alt="IT Technology" className="w-full h-auto" />
            </div>
            <div className="space-y-6">
              <h2 className="text-3xl font-bold text-foreground">{t.itSector.digitalInnovationHub}</h2>
              <p className="text-foreground/80 leading-relaxed">{t.itSector.itDescription1}</p>
              <p className="text-foreground/80 leading-relaxed">{t.itSector.itDescription2}</p>
              <div className="space-y-2">
                <div className="bg-accent/10 border border-accent rounded-lg p-3">
                  <p className="text-foreground font-semibold text-sm">🔧 {t.itSector.softwareDevelopment}</p>
                </div>
                <div className="bg-accent/10 border border-accent rounded-lg p-3">
                  <p className="text-foreground font-semibold text-sm">☁️ {t.itSector.cloudAISolutions}</p>
                </div>
                <div className="bg-accent/10 border border-accent rounded-lg p-3">
                  <p className="text-foreground font-semibold text-sm">🔐 {t.itSector.cybersecurity}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Content Section 2: Text Left, Image Right */}
      <section className="py-16 bg-card border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6 order-2 md:order-1">
              <h2 className="text-3xl font-bold text-foreground">{t.itSector.careerOpportunities}</h2>
              <p className="text-foreground/80 leading-relaxed">{t.itSector.careerDescription1}</p>
              <p className="text-foreground/80 leading-relaxed">{t.itSector.careerDescription2}</p>
              <button className="bg-primary text-primary-foreground px-6 py-2 rounded-lg font-semibold hover:opacity-90 transition-opacity">
                {t.itSector.exploreOpportunities}
              </button>
            </div>
            <div className="rounded-lg overflow-hidden order-1 md:order-2">
              <img
                src="/career-development-team-collaboration.jpg"
                alt="Career Opportunities"
                className="w-full h-auto"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <ContactSection language={language} />

      {/* Footer */}
      <Footer language={language} />
    </div>
  )
}
