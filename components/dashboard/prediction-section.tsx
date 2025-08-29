"use client"

import useSWR from "swr"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip } from "recharts"
import { useI18n } from "@/components/language/i18n-provider"

const fetcher = (url: string) => fetch(url).then((r) => r.json())

type PredictionData = {
  diseaseRisk: "Low" | "Medium" | "High"
  infectionTrend: { date: string; riskIndex: number }[]
  recommendations: string[]
}

export function PredictionSection() {
  const { t } = useI18n()
  const { data } = useSWR<PredictionData>("/api/predictions", fetcher, { refreshInterval: 12000 })

  const risk = data?.diseaseRisk ?? "Low"
  const riskBadgeClass =
    risk === "High"
      ? "bg-red-50 text-red-700"
      : risk === "Medium"
        ? "bg-orange-50 text-orange-700"
        : "bg-emerald-50 text-emerald-700"

  return (
    <Card className="rounded-xl shadow-sm">
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <CardTitle className="text-pretty text-base font-semibold">{t("predictions")}</CardTitle>
          <Badge className={riskBadgeClass}>
            {t("diseaseRisk")}: {risk}
          </Badge>
        </div>
      </CardHeader>
      <CardContent className="grid grid-cols-1 gap-4 md:grid-cols-3">
        <div className="md:col-span-2 rounded-lg border p-3">
          <div className="mb-2 text-sm font-medium">Infection Trend</div>
          <div className="h-48">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data?.infectionTrend ?? []}>
                <defs>
                  <linearGradient id="risk" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#ef4444" stopOpacity={0.5} />
                    <stop offset="95%" stopColor="#ef4444" stopOpacity={0.05} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis dataKey="date" />
                <YAxis width={32} />
                <Tooltip />
                <Area type="monotone" dataKey="riskIndex" stroke="#ef4444" fill="url(#risk)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
        <div className="rounded-lg border p-3">
          <div className="mb-2 text-sm font-medium">{t("recommendations")}</div>
          <ul className="list-disc space-y-2 pl-5 text-sm">
            {(data?.recommendations ?? []).map((rec, i) => (
              <li key={i} className="text-pretty">
                {rec}
              </li>
            ))}
          </ul>
        </div>
      </CardContent>
    </Card>
  )
}
