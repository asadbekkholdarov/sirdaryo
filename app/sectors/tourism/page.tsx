"use client"

import { useState } from "react"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { ContactSection } from "@/components/contact-section"
import { translations, type Language } from "@/lib/translations"

export default function TourismPage() {
  const [language, setLanguage] = useState<Language>("en")
  const t = translations[language]

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navbar currentLanguage={language} onLanguageChange={setLanguage} />

      {/* Hero Section */}
      <section className="bg-gradient-to-r from-primary to-primary/80 text-primary-foreground py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">✈️ {t.tourismSector.title}</h1>
          <p className="text-xl opacity-90 max-w-2xl mx-auto">{t.tourismSector.subtitle}</p>
        </div>
      </section>

      <section className="py-16 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div className="rounded-lg overflow-hidden">
              <img
                src="/tourism-travel-hospitality-destination.jpg"
                alt="Tourism Destination"
                className="w-full h-auto"
              />
            </div>
            <div className="space-y-6">
              <h2 className="text-3xl font-bold text-foreground">{t.tourismSector.tourismDestination}</h2>
              <p className="text-foreground/80 leading-relaxed">{t.tourismSector.tourismDescription1}</p>
              <p className="text-foreground/80 leading-relaxed">{t.tourismSector.tourismDescription2}</p>
              <ul className="space-y-2">
                <li className="flex items-center gap-3">
                  <span className="text-accent font-bold">✓</span>
                  <span className="text-foreground">{t.tourismSector.culturalTours}</span>
                </li>
                <li className="flex items-center gap-3">
                  <span className="text-accent font-bold">✓</span>
                  <span className="text-foreground">{t.tourismSector.natureTourism}</span>
                </li>
                <li className="flex items-center gap-3">
                  <span className="text-accent font-bold">✓</span>
                  <span className="text-foreground">{t.tourismSector.hospitality}</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-card border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6 order-2 md:order-1">
              <h2 className="text-3xl font-bold text-foreground">{t.tourismSector.growthPotential}</h2>
              <p className="text-foreground/80 leading-relaxed">{t.tourismSector.growthDesc1}</p>
              <p className="text-foreground/80 leading-relaxed">{t.tourismSector.growthDesc2}</p>
              <button className="bg-primary text-primary-foreground px-6 py-2 rounded-lg font-semibold hover:opacity-90 transition-opacity">
                {t.tourismSector.developHospitality}
              </button>
            </div>
            <div className="rounded-lg overflow-hidden order-1 md:order-2">
              <img src="/hospitality-luxury-hotel-resort.jpg" alt="Hospitality Investment" className="w-full h-auto" />
            </div>
          </div>
        </div>
      </section>

      <ContactSection language={language} />
      <Footer language={language} />
    </div>
  )
}
