"use client"

import useSWR from "swr"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Droplets, Thermometer, TriangleAlert, Sprout } from "lucide-react"
import { useI18n } from "@/components/language/i18n-provider"

const fetcher = (url: string) => fetch(url).then((r) => r.json())

type OverviewData = {
  totalFields: number
  alertsCount: number
  avgSoilMoisture: number
  avgTemperature: number
}

export function OverviewCards() {
  const { t } = useI18n()
  const { data } = useSWR<OverviewData>("/api/overview", fetcher, { refreshInterval: 6000 })

  const items = [
    {
      title: t("totalFields"),
      value: data?.totalFields ?? 0,
      icon: <Sprout className="size-5 text-emerald-600" aria-hidden />,
    },
    {
      title: t("alerts"),
      value: data?.alertsCount ?? 0,
      icon: <TriangleAlert className="size-5 text-red-600" aria-hidden />,
    },
    {
      title: t("avgSoilMoisture"),
      value: data ? `${data.avgSoilMoisture}%` : "--",
      icon: <Droplets className="size-5 text-emerald-600" aria-hidden />,
    },
    {
      title: t("avgTemperature"),
      value: data ? `${data.avgTemperature}°C` : "--",
      icon: <Thermometer className="size-5 text-emerald-600" aria-hidden />,
    },
  ]

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {items.map((it) => (
        <Card key={it.title} className="rounded-xl shadow-sm">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">{it.title}</CardTitle>
            {it.icon}
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-semibold">{it.value}</div>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
