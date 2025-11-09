"use client"

import React, { createContext, useContext, useEffect, useState } from 'react'

type SettingsContextType = {
  language: string
  setLanguage: (l: string) => void
  currency: string
  setCurrency: (c: string) => void
  formatPrice: (amount: number) => string
  t: (key: string) => string
}

const SettingsContext = createContext<SettingsContextType | null>(null)

export function SettingsProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguage] = useState(() =>
    typeof window !== 'undefined' ? localStorage.getItem('lang') || 'en' : 'en'
  )
  const [currency, setCurrency] = useState(() =>
    typeof window !== 'undefined' ? localStorage.getItem('curr') || 'INR' : 'INR'
  )

  // Persist changes to localStorage and update document language attribute
  useEffect(() => {
    try {
      localStorage.setItem('lang', language)
    } catch {
      /* ignore */
    }
    if (typeof document !== 'undefined') document.documentElement.lang = language
  }, [language])

  useEffect(() => {
    try {
      localStorage.setItem('curr', currency)
    } catch {
      /* ignore */
    }
  }, [currency])

  // simple static rates relative to INR for demo purposes
  const rates: Record<string, number> = {
    INR: 1,
    USD: 0.012,
    EUR: 0.011,
    GBP: 0.009,
    JPY: 1.6,
  }

  // Simple translations map for a few UI strings (expand as needed)
  const translations: Record<string, Record<string, string>> = {
    en: {
      ABOUT: 'ABOUT',
      HELP: 'HELP',
      POLICY: 'POLICY',
      FOLLOW_US: 'FOLLOW US',
      SETTINGS: 'SETTINGS',
      LANGUAGE: 'Language',
      CURRENCY: 'Currency',
      COPYRIGHT: '— All rights reserved.',
      WELCOME: '✨ Welcome to Cloak — Best deals everyday! ✨',
      LOGIN: 'Login',
      SIGN_UP: 'Sign Up',
    },
    hi: {
      ABOUT: 'हमारे बारे में',
      HELP: 'सहायता',
      POLICY: 'नीति',
      FOLLOW_US: 'हमें फ़ॉलो करें',
      SETTINGS: 'सेटिंग्स',
      LANGUAGE: 'भाषा',
      CURRENCY: 'मुद्रा',
      COPYRIGHT: '— सर्वाधिकार सुरक्षित।',
      WELCOME: '✨ Cloak में आपका स्वागत है — रोज़ के सर्वश्रेष्ठ सौदे! ✨',
      LOGIN: 'लॉगिन',
      SIGN_UP: 'साइन अप',
    },
    fr: {
      ABOUT: 'À PROPOS',
      HELP: "AIDE",
      POLICY: 'POLITIQUE',
      FOLLOW_US: 'SUIVEZ-NOUS',
      SETTINGS: 'PARAMÈTRES',
      LANGUAGE: 'Langue',
      CURRENCY: 'Devise',
      COPYRIGHT: '— Tous droits réservés.',
      WELCOME: '✨ Bienvenue chez Cloak — Meilleures offres tous les jours ! ✨',
      LOGIN: 'Connexion',
      SIGN_UP: 'Inscription',
    },
    de: {
      ABOUT: 'ÜBER UNS',
      HELP: 'HILFE',
      POLICY: 'RICHTLINIE',
      FOLLOW_US: 'FOLGEN SIE UNS',
      SETTINGS: 'EINSTELLUNGEN',
      LANGUAGE: 'Sprache',
      CURRENCY: 'Währung',
      COPYRIGHT: '— Alle Rechte vorbehalten.',
      WELCOME: '✨ Willkommen bei Cloak — Beste Angebote jeden Tag! ✨',
      LOGIN: 'Anmelden',
      SIGN_UP: 'Registrieren',
    },
    es: {
      ABOUT: 'ACERCA DE',
      HELP: 'AYUDA',
      POLICY: 'POLÍTICA',
      FOLLOW_US: 'SÍGUENOS',
      SETTINGS: 'AJUSTES',
      LANGUAGE: 'Idioma',
      CURRENCY: 'Moneda',
      COPYRIGHT: '— Todos los derechos reservados.',
      WELCOME: '✨ Bienvenido a Cloak — ¡Las mejores ofertas todos los días! ✨',
      LOGIN: 'Iniciar sesión',
      SIGN_UP: 'Regístrate',
    },
  }

  const t = (key: string) => {
    return translations[language]?.[key] ?? translations['en']?.[key] ?? key
  }

  const formatPrice = (amount: number) => {
    const rate = rates[currency] ?? 1
    const converted = amount * rate
    try {
      // Use Intl.NumberFormat where possible for correct currency formatting
      return new Intl.NumberFormat(language, {
        style: 'currency',
        currency,
        maximumFractionDigits: currency === 'JPY' ? 0 : 2,
      }).format(converted)
    } catch {
      // fallback
      const symbolMap: Record<string, string> = { INR: '₹', USD: '$', EUR: '€', GBP: '£', JPY: '¥' }
      const sym = symbolMap[currency] ?? ''
      return `${sym}${converted.toFixed(2)}`
    }
  }

  return (
    <SettingsContext.Provider value={{ language, setLanguage, currency, setCurrency, formatPrice, t }}>
      {children}
    </SettingsContext.Provider>
  )
}

export const useSettings = () => {
  const ctx = useContext(SettingsContext)
  if (!ctx) throw new Error('useSettings must be used within SettingsProvider')
  return ctx
}

export default SettingsContext
