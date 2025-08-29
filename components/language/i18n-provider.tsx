"use client"

import type React from "react"
import { createContext, useContext, useState, useMemo } from "react"

type Lang = "en" | "hi"

const dict: Record<Lang, Record<string, string>> = {
  en: {
    dashboard: "Dashboard",
    overview: "Dashboard Overview",
    totalFields: "Total Fields",
    alerts: "Alerts",
    avgSoilMoisture: "Avg Soil Moisture",
    avgTemperature: "Avg Temperature",
    fieldDetails: "Field Details",
    irrigateNow: "Irrigate Now",
    sprayNow: "Spray Now",
    predictions: "Prediction & Recommendations",
    iotControls: "IoT Controls",
    alertsSection: "Critical Alerts",
    status: "Status",
    nextWatering: "Next Watering",
    waterUsage: "Water Usage",
    pesticideTank: "Pesticide Tank",
    diseaseRisk: "Disease Risk",
    recommendations: "Recommendations",
    login: "Login",
    signup: "Signup",
    email: "Email",
    password: "Password",
    submit: "Submit",
    english: "English",
    hindi: "Hindi",
    healthy: "Healthy",
    warning: "Warning",
    critical: "Critical",
  },
  hi: {
    dashboard: "डैशबोर्ड",
    overview: "डैशबोर्ड सारांश",
    totalFields: "कुल खेत",
    alerts: "चेतावनी",
    avgSoilMoisture: "औसत मिट्टी नमी",
    avgTemperature: "औसत तापमान",
    fieldDetails: "खेत विवरण",
    irrigateNow: "अभी सिंचाई करें",
    sprayNow: "अभी स्प्रे करें",
    predictions: "पूर्वानुमान और सिफ़ारिशें",
    iotControls: "IoT नियंत्रण",
    alertsSection: "गंभीर चेतावनी",
    status: "स्थिति",
    nextWatering: "अगली सिंचाई",
    waterUsage: "पानी उपयोग",
    pesticideTank: "कीटनाशक टैंक",
    diseaseRisk: "रोग जोखिम",
    recommendations: "सिफ़ारिशें",
    login: "लॉगिन",
    signup: "साइनअप",
    email: "ईमेल",
    password: "पासवर्ड",
    submit: "जमा करें",
    english: "अंग्रेज़ी",
    hindi: "हिंदी",
    healthy: "स्वस्थ",
    warning: "चेतावनी",
    critical: "गंभीर",
  },
}

type Ctx = {
  lang: Lang
  t: (k: string) => string
  setLang: (l: Lang) => void
}

const I18nContext = createContext<Ctx | null>(null)

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLang] = useState<Lang>("en")
  const value = useMemo(
    () => ({
      lang,
      setLang,
      t: (k: string) => dict[lang][k] ?? k,
    }),
    [lang],
  )
  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>
}

export function useI18n() {
  const ctx = useContext(I18nContext)
  if (!ctx) throw new Error("useI18n must be used within LanguageProvider")
  return ctx
}
