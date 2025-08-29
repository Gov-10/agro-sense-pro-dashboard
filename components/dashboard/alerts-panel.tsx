"use client"

import useSWR from "swr"
import { Card, CardContent } from "@/components/ui/card"

const fetcher = (url: string) => fetch(url).then((r) => r.json())

type Alert = { id: string; message: string; severity: "critical" | "warning"; field?: string; time: string }

export function AlertsPanel() {
  const { data } = useSWR<{ alerts: Alert[] }>("/api/alerts", fetcher, { refreshInterval: 5000 })
  const alerts = data?.alerts ?? []

  return (
    <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
      {alerts.map((a) => (
        <Card
          key={a.id}
          className={`rounded-lg shadow-sm border-l-4 ${
            a.severity === "critical" ? "border-red-600" : "border-orange-500"
          }`}
          aria-live={a.severity === "critical" ? "assertive" : "polite"}
        >
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <p className={`text-sm ${a.severity === "critical" ? "text-red-700" : "text-orange-700"}`}>{a.message}</p>
              <span className="text-xs text-muted-foreground">{a.time}</span>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
