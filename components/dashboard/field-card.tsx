"use client"

import useSWR from "swr"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { useToast } from "@/hooks/use-toast"
import { useI18n } from "@/components/language/i18n-provider"
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip, CartesianGrid, LineChart, Line } from "recharts"

const fetcher = (url: string) => fetch(url).then((r) => r.json())

type SensorPoint = { time: string; moisture: number; temperature: number; light: number; ph: number }
type FieldDetail = {
  id: string
  name: string
  plantCount: number
  healthStatus: "Healthy" | "Warning" | "Critical"
  sensorHistory: SensorPoint[]
}

export function FieldCard({
  fieldId,
  name,
  plantCount,
  healthStatus,
}: {
  fieldId: string
  name: string
  plantCount: number
  healthStatus: "Healthy" | "Warning" | "Critical"
}) {
  const { t } = useI18n()
  const { toast } = useToast()
  const { data } = useSWR<FieldDetail>(`/api/fields/${fieldId}`, fetcher, { refreshInterval: 6000 })

  const statusColor =
    healthStatus === "Healthy" ? "bg-emerald-600" : healthStatus === "Warning" ? "bg-orange-500" : "bg-red-600"

  async function action(path: string, label: string) {
    const res = await fetch(path, { method: "POST" })
    if (res.ok) {
      toast({ title: label, description: "Action queued successfully." })
    } else {
      toast({ title: "Action failed", description: "Please retry.", variant: "destructive" })
    }
  }

  const hist = data?.sensorHistory ?? []

  return (
    <Card className="rounded-xl shadow-sm">
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <CardTitle className="text-pretty text-base font-semibold">{name}</CardTitle>
          <div className="flex items-center gap-2">
            <span className={`h-2 w-2 rounded-full ${statusColor}`} aria-hidden />
            <Badge
              variant="secondary"
              className={
                healthStatus === "Healthy"
                  ? "bg-emerald-50 text-emerald-700"
                  : healthStatus === "Warning"
                    ? "bg-orange-50 text-orange-700"
                    : "bg-red-50 text-red-700"
              }
            >
              {healthStatus}
            </Badge>
          </div>
        </div>
        <div className="text-sm text-muted-foreground">{new Intl.NumberFormat().format(plantCount)} plants</div>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <div className="rounded-lg border p-3">
            <div className="mb-2 text-sm font-medium">Soil Moisture (%)</div>
            <div className="h-36">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={hist}>
                  <defs>
                    <linearGradient id={`${fieldId}-moist`} x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#10b981" stopOpacity={0.5} />
                      <stop offset="95%" stopColor="#10b981" stopOpacity={0.05} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                  <XAxis dataKey="time" hide />
                  <YAxis width={28} />
                  <Tooltip />
                  <Area type="monotone" dataKey="moisture" stroke="#10b981" fill={`url(#${fieldId}-moist)`} />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>
          <div className="rounded-lg border p-3">
            <div className="mb-2 text-sm font-medium">Temperature (°C)</div>
            <div className="h-36">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={hist}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                  <XAxis dataKey="time" hide />
                  <YAxis width={28} />
                  <Tooltip />
                  <Line type="monotone" dataKey="temperature" stroke="#0ea5e9" dot={false} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
          <div className="rounded-lg border p-3">
            <div className="mb-2 text-sm font-medium">Light Level (lux)</div>
            <div className="h-36">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={hist}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                  <XAxis dataKey="time" hide />
                  <YAxis width={28} />
                  <Tooltip />
                  <Line type="monotone" dataKey="light" stroke="#f59e0b" dot={false} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
          <div className="rounded-lg border p-3">
            <div className="mb-2 text-sm font-medium">pH Level</div>
            <div className="h-36">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={hist}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                  <XAxis dataKey="time" hide />
                  <YAxis width={28} />
                  <Tooltip />
                  <Line type="monotone" dataKey="ph" stroke="#64748b" dot={false} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <Button
            className="bg-emerald-600 hover:bg-emerald-700"
            onClick={() => action(`/api/actions/irrigate?field=${encodeURIComponent(fieldId)}`, "Irrigation started")}
          >
            {t("irrigateNow")}
          </Button>
          <Button
            variant="secondary"
            className="bg-orange-500 text-white hover:bg-orange-600"
            onClick={() => action(`/api/actions/spray?field=${encodeURIComponent(fieldId)}`, "Spraying initiated")}
          >
            {t("sprayNow")}
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
