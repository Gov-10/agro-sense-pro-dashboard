"use client"

import useSWR from "swr"
import { FieldCard } from "./field-card"

const fetcher = (url: string) => fetch(url).then((r) => r.json())

type Field = {
  id: string
  name: string
  plantCount: number
  healthStatus: "Healthy" | "Warning" | "Critical"
}

export function FieldList() {
  const { data } = useSWR<{ fields: Field[] }>("/api/fields", fetcher, { refreshInterval: 7000 })
  const fields = data?.fields ?? []
  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
      {fields.map((f) => (
        <FieldCard key={f.id} fieldId={f.id} name={f.name} plantCount={f.plantCount} healthStatus={f.healthStatus} />
      ))}
    </div>
  )
}
