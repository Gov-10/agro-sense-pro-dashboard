"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import Link from "next/link"
import { useI18n } from "@/components/language/i18n-provider"

export default function SignupPage() {
  const { t } = useI18n()
  const router = useRouter()
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")

  return (
    <main className="grid min-h-dvh place-items-center bg-background">
      <Card className="w-full max-w-sm rounded-xl shadow-sm">
        <CardHeader>
          <CardTitle className="text-center text-lg font-semibold">{t("signup")}</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <label className="mb-1 block text-sm">{t("email")}</label>
            <Input type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
          </div>
          <div>
            <label className="mb-1 block text-sm">{t("password")}</label>
            <Input type="password" value={password} onChange={(e) => setPassword(e.target.value)} />
          </div>
          <Button
            className="w-full bg-emerald-600 hover:bg-emerald-700"
            onClick={() => {
              if (email && password) {
                localStorage.setItem("agrisense_auth", "true")
                router.push("/")
              }
            }}
          >
            {t("submit")}
          </Button>
          <div className="text-center text-sm">
            <Link className="text-emerald-700 underline" href="/login">
              {t("login")}
            </Link>
          </div>
        </CardContent>
      </Card>
    </main>
  )
}
