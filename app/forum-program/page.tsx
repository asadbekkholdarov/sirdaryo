"use client"

import { useState } from "react"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { ContactSection } from "@/components/contact-section"
import { translations, type Language } from "@/lib/translations"

export default function ForumProgramPage() {
  const [language, setLanguage] = useState<Language>("en")
  const t = translations[language]

  const scheduleDay1 = [
    { time: "08:00 - 09:00", title: "Registration & Welcome Coffee", speaker: "" },
    { time: "09:00 - 09:30", title: "Opening Ceremony", speaker: "Director of Conference" },
    { time: "09:30 - 11:00", title: "Keynote: Global Trends in Innovation", speaker: "Dr. Ahmed Hassan" },
    { time: "11:00 - 11:30", title: "Coffee Break", speaker: "" },
    { time: "11:30 - 13:00", title: "Panel Discussion: Future of Technology", speaker: "Multiple Speakers" },
    { time: "13:00 - 14:00", title: "Lunch", speaker: "" },
    { time: "14:00 - 15:30", title: "Workshop: Digital Transformation", speaker: "Tech Experts" },
    { time: "15:30 - 17:00", title: "Networking Session", speaker: "Open Forum" },
  ]

  const scheduleDay2 = [
    { time: "08:30 - 09:00", title: "Day 2 Welcome & Updates", speaker: "Organizers" },
    { time: "09:00 - 10:30", title: "Industry Insights: Textile Sector", speaker: "Ms. Fatima Ali" },
    { time: "10:30 - 11:00", title: "Coffee Break", speaker: "" },
    { time: "11:00 - 12:30", title: "Tourism & Hospitality Forum", speaker: "Industry Leaders" },
    { time: "12:30 - 13:30", title: "Lunch", speaker: "" },
    { time: "13:30 - 15:00", title: "Agricultural Innovation Workshop", speaker: "Dr. Mohammad Khan" },
    { time: "15:00 - 16:30", title: "Automotive Industry Summit", speaker: "Tech & Manufacturing Experts" },
    { time: "16:30 - 17:30", title: "Closing Ceremony & Awards", speaker: "Conference Directors" },
  ]

  const instructions = [
    {
      step: 1,
      title: t.forumProgram.registration,
      description: t.forumProgram.registrationDesc,
      icon: "📝",
    },
    {
      step: 2,
      title: t.forumProgram.checkSchedule,
      description: t.forumProgram.checkScheduleDesc,
      icon: "📅",
    },
    {
      step: 3,
      title: t.forumProgram.network,
      description: t.forumProgram.networkDesc,
      icon: "🤝",
    },
    {
      step: 4,
      title: t.forumProgram.participate,
      description: t.forumProgram.participateDesc,
      icon: "💬",
    },
  ]

  const ScheduleDay = ({ day, schedule }: { day: number; schedule: typeof scheduleDay1 }) => (
    <div className="space-y-4">
      <h3 className="text-2xl font-bold text-primary mb-6">
        {t.forumProgram.day} {day}
      </h3>
      <div className="space-y-3">
        {schedule.map((session, idx) => (
          <div key={idx} className="bg-card border border-border rounded-lg p-4 hover:border-primary transition-colors">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <div className="flex-1">
                <div className="text-sm font-semibold text-accent mb-1">{session.time}</div>
                <div className="text-lg font-semibold text-foreground">{session.title}</div>
                {session.speaker && <div className="text-sm text-foreground/75 mt-1">{session.speaker}</div>}
              </div>
              <div className="flex-shrink-0">
                <span className="inline-block bg-secondary text-secondary-foreground px-3 py-1 rounded-full text-xs font-medium">
                  {t.forumProgram.day} {day}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navbar currentLanguage={language} onLanguageChange={setLanguage} />

      {/* Hero Section */}
      <section className="bg-gradient-to-r from-primary to-primary/80 text-primary-foreground py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">{t.forumProgram.title}</h1>
          <p className="text-xl opacity-90 max-w-2xl mx-auto">{t.forumProgram.subtitle}</p>
        </div>
      </section>

      {/* Schedule Section */}
      <section className="py-16 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-foreground mb-12 text-center">{t.forumProgram.schedule}</h2>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <ScheduleDay day={1} schedule={scheduleDay1} />
            <ScheduleDay day={2} schedule={scheduleDay2} />
          </div>
        </div>
      </section>

      {/* Instructions Section */}
      <section className="py-16 bg-card border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-foreground mb-12 text-center">{t.forumProgram.stepsToParticipate}</h2>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {instructions.map((instruction) => (
              <div
                key={instruction.step}
                className="bg-background rounded-lg p-6 border border-border text-center hover:border-primary transition-colors"
              >
                <div className="text-5xl mb-4">{instruction.icon}</div>
                <div className="inline-block bg-primary text-primary-foreground rounded-full w-10 h-10 flex items-center justify-center font-bold mb-4">
                  {instruction.step}
                </div>
                <h3 className="text-lg font-bold text-foreground mb-2">{instruction.title}</h3>
                <p className="text-foreground/75 text-sm">{instruction.description}</p>
              </div>
            ))}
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
