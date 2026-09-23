"use client"

import * as React from "react"

type Lang = "en" | "ja"

const translations: Record<string, Record<Lang, string>> = {
  donateNow: { en: "Donate Now", ja: "寄付する" },
  aboutChloe: { en: "About Chloe", ja: "クロエについて" },
  herInformation: { en: "Her information", ja: "彼女の情報" },
  supportShort: { en: "Support Her Journey", ja: "彼女の旅を支援する" },
  joinMovement: { en: "Join the movement", ja: "ムーブメントに参加する" },
  readyTitle: { en: "Ready to Make a Difference?", ja: "変化を生み出す準備はできていますか？" },
  startDonating: { en: "Start Donating Today", ja: "今すぐ寄付を始める" },
  heroDescription: {
    en: "This is a little space where I share the special moments in my life and the journey of growing into the person I’m becoming. I hope that many years from now, when I look back on these memories, I’ll be able to smile and feel grateful for every moment that brought me here. 🤍``~",
    ja: "クロエ（Nguyen Pham Khanh Chi）がソフトウェアエンジニアのKOLになるための旅を支援してください。すべての貢献が彼女の夢の達成に役立ちます。",
  },
  personalInformation: { en: "Personal Information", ja: "個人情報" },
  achievements: { en: "Achievements", ja: "実績" },
}

function loadInitial(): Lang {
  try {
    const v = localStorage.getItem("lang") as Lang | null
    return v === "ja" ? "ja" : "en"
  } catch {
    return "en"
  }
}

const LanguageContext = React.createContext<{
  lang: Lang
  setLang: (l: Lang) => void
  t: (key: string) => string
} | null>(null)

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLang] = React.useState<Lang>("en")

  React.useEffect(() => {
    const initial = loadInitial()
    setLang(initial)
  }, [])

  React.useEffect(() => {
    try {
      localStorage.setItem("lang", lang)
    } catch {}
  }, [lang])

  const t = React.useCallback(
    (key: string) => {
      const entry = translations[key]
      if (!entry) return key
      return entry[lang] ?? entry.en
    },
    [lang]
  )

  return (
    <LanguageContext.Provider value={{ lang, setLang, t }}>
      {children}
    </LanguageContext.Provider>
  )
}

export function useLanguage() {
  const ctx = React.useContext(LanguageContext)
  if (!ctx) throw new Error("useLanguage must be used within LanguageProvider")
  return ctx
}

export default LanguageProvider
