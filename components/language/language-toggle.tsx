"use client"

import { useI18n } from "./i18n-provider"
import { Button } from "@/components/ui/button"

export function LanguageToggle() {
  const { lang, setLang, t } = useI18n()
  const next = lang === "en" ? "hi" : "en"
  return (
    <Button variant="outline" onClick={() => setLang(next)} aria-label="Toggle language">
      {lang === "en" ? t("hindi") : t("english")}
    </Button>
  )
}
