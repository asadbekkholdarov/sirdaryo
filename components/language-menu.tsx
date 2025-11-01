"use client"

import { useState } from "react"
import type { Language } from "@/lib/translations"

interface LanguageMenuProps {
  currentLanguage: Language
  onLanguageChange: (lang: Language) => void
}

export function LanguageMenu({ currentLanguage, onLanguageChange }: LanguageMenuProps) {
  const [isOpen, setIsOpen] = useState(false)
  const languages: { code: Language; name: string }[] = [
    { code: "en", name: "English" },
    { code: "ru", name: "Русский" },
    { code: "uz", name: "O'zbekcha" },
    { code: "ch", name: "中文" },
  ]

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="px-3 py-2 rounded-md text-sm font-medium bg-secondary text-secondary-foreground hover:bg-secondary/90 transition-colors"
      >
        {languages.find((l) => l.code === currentLanguage)?.name}
      </button>
      {isOpen && (
        <div className="absolute right-0 mt-2 w-40 bg-card border border-border rounded-lg shadow-lg z-50">
          {languages.map((lang) => (
            <button
              key={lang.code}
              onClick={() => {
                onLanguageChange(lang.code)
                setIsOpen(false)
              }}
              className={`block w-full text-left px-4 py-2 hover:bg-primary hover:text-primary-foreground transition-colors ${
                currentLanguage === lang.code ? "bg-primary text-primary-foreground" : ""
              }`}
            >
              {lang.name}
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
