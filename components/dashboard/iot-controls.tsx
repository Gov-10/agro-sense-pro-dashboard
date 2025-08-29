"use client"

import useSWR from "swr"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Switch } from "@/components/ui/switch"
import { Button } from "@/components/ui/button"
import { useToast } from "@/hooks/use-toast"
import { useI18n } from "@/components/language/i18n-provider"

const fetcher = (url: string) => fetch(url).then((r) => r.json())

type IoTData = {
  irrigationStatus: "Idle" | "Watering"
  nextWatering: string
  waterUsagePercent: number
  pesticideLevelPercent: number
}

export function IoTControls() {
  const { t } = useI18n()
  const { toast } = useToast()
  const { data, mutate } = useSWR<IoTData>("/api/iot", fetcher, { refreshInterval: 8000 })

  async function toggleIrrigation() {
    const res = await fetch("/api/actions/irrigate", { method: "POST" })
    if (res.ok) {
      toast({ title: "Irrigation toggled", description: "Irrigation system state updated." })
      mutate()
    } else {
      toast({ title: "Failed to toggle", variant: "destructive" })
    }
  }

  async function triggerSpray() {
    const res = await fetch("/api/actions/spray", { method: "POST" })
    if (res.ok) {
      toast({ title: "Spraying started", description: "Pesticide spray initiated." })
      mutate()
    } else {
      toast({ title: "Failed to spray", variant: "destructive" })
    }
  }

  return (
    <Card className="rounded-xl shadow-sm">
      <CardHeader className="pb-3">
        <CardTitle className="text-pretty text-base font-semibold">{t("iotControls")}</CardTitle>
      </CardHeader>
      <CardContent className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <div className="rounded-lg border p-4">
          <div className="mb-2 text-sm font-medium">
            {t("status")}: {data?.irrigationStatus ?? "Idle"}
          </div>
          <div className="flex items-center gap-3">
            <Switch
              checked={data?.irrigationStatus === "Watering"}
              onCheckedChange={toggleIrrigation}
              aria-label="Toggle irrigation"
            />
            <Button className="bg-emerald-600 hover:bg-emerald-700" onClick={toggleIrrigation}>
              {data?.irrigationStatus === "Watering" ? "Stop Irrigation" : "Start Irrigation"}
            </Button>
          </div>
          <div className="mt-4 text-sm text-muted-foreground">
            {t("nextWatering")}: {data?.nextWatering ?? "--"}
          </div>
        </div>

        <div className="rounded-lg border p-4 space-y-4">
          <div>
            <div className="mb-2 text-sm font-medium">{t("waterUsage")}</div>
            <Progress value={data?.waterUsagePercent ?? 0} className="h-2" />
          </div>
          <div>
            <div className="mb-2 text-sm font-medium">{t("pesticideTank")}</div>
            <Progress value={data?.pesticideLevelPercent ?? 0} className="h-2 [&>div]:bg-orange-500" />
          </div>
          <Button variant="secondary" className="bg-orange-500 text-white hover:bg-orange-600" onClick={triggerSpray}>
            Start Spray
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
