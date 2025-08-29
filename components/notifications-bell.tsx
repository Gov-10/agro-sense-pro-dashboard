"use client"

import useSWR from "swr"
import { Bell } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"

const fetcher = (url: string) => fetch(url).then((r) => r.json())

export function NotificationsBell() {
  const { data } = useSWR<{ alerts: any[] }>("/api/alerts", fetcher, { refreshInterval: 5000 })
  const count = data?.alerts?.filter((a) => a.severity === "critical").length ?? 0

  return (
    <div className="relative">
      <Button variant="ghost" size="icon" aria-label="Notifications">
        <Bell className="size-5" />
      </Button>
      {count > 0 ? <Badge className="absolute -right-1 -top-1 bg-red-600 text-white shadow">{count}</Badge> : null}
    </div>
  )
}
