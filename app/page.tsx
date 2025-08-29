"use client"

import { useEffect } from "react"
import { useRouter } from "next/navigation"
import { LanguageProvider } from "@/components/language/i18n-provider"
import { LanguageToggle } from "@/components/language/language-toggle"
import { OverviewCards } from "@/components/dashboard/overview-cards"
import { FieldList } from "@/components/dashboard/field-list"
import { PredictionSection } from "@/components/dashboard/prediction-section"
import { IoTControls } from "@/components/dashboard/iot-controls"
import { AlertsPanel } from "@/components/dashboard/alerts-panel"
import { NotificationsBell } from "@/components/notifications-bell"
import { Button } from "@/components/ui/button"
import { useI18n } from "@/components/language/i18n-provider"

function DashboardContent() {
  const { t } = useI18n()
  return (
    <main className="min-h-dvh bg-background text-foreground">
      <header className="sticky top-0 z-10 border-b bg-white/70 backdrop-blur supports-[backdrop-filter]:bg-white/60 dark:bg-background">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
          <div className="flex items-center gap-3">
            <div className="size-8 rounded-md bg-emerald-600" aria-hidden />
            <h1 className="text-pretty text-lg font-semibold tracking-tight">AgriSense Pro</h1>
          </div>
          <div className="flex items-center gap-2">
            <LanguageToggle />
            <NotificationsBell />
            <Button
              variant="outline"
              onClick={() => {
                if (typeof window !== "undefined") {
                  localStorage.removeItem("agrisense_auth")
                  window.location.href = "/login"
                }
              }}
            >
              Logout
            </Button>
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-6xl space-y-8 px-4 py-6">
        <section aria-labelledby="overview-title" className="space-y-3">
          <h2 id="overview-title" className="text-pretty text-xl font-semibold">
            {t("overview")}
          </h2>
          <OverviewCards />
        </section>

        <section aria-labelledby="fields-title" className="space-y-3">
          <h2 id="fields-title" className="text-pretty text-xl font-semibold">
            {t("fieldDetails")}
          </h2>
          <FieldList />
        </section>

        <section aria-labelledby="predictions-title" className="space-y-3">
          <h2 id="predictions-title" className="text-pretty text-xl font-semibold">
            {t("predictions")}
          </h2>
          <PredictionSection />
        </section>

        <section aria-labelledby="iot-title" className="space-y-3">
          <h2 id="iot-title" className="text-pretty text-xl font-semibold">
            {t("iotControls")}
          </h2>
          <IoTControls />
        </section>

        <section aria-labelledby="alerts-title" className="space-y-3">
          <h2 id="alerts-title" className="text-pretty text-xl font-semibold">
            {t("alertsSection")}
          </h2>
          <AlertsPanel />
        </section>
      </div>
    </main>
  )
}

export default function HomePage() {
  const router = useRouter()

  useEffect(() => {
    const isAuthed = typeof window !== "undefined" && localStorage.getItem("agrisense_auth")
    if (!isAuthed) {
      // router.push("/login")
    }
  }, [router])

  return (
    <LanguageProvider>
      <DashboardContent />
    </LanguageProvider>
  )
}
