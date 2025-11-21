"use client"

import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from "recharts"

const data = [
  { name: "Electronics", value: 400, color: "var(--color-chart-1)" },
  { name: "Clothing", value: 300, color: "var(--color-chart-2)" },
  { name: "Home", value: 300, color: "var(--color-chart-3)" },
  { name: "Books", value: 200, color: "var(--color-chart-4)" },
]

export function CategoryDistribution() {
  return (
    <ResponsiveContainer width="100%" height={300}>
      <PieChart>
        <Pie data={data} cx="50%" cy="50%" innerRadius={60} outerRadius={80} paddingAngle={5} dataKey="value">
          {data.map((entry, index) => (
            <Cell key={`cell-${index}`} fill={entry.color} />
          ))}
        </Pie>
        <Tooltip
          content={({ active, payload }) => {
            if (active && payload && payload.length) {
              return (
                <div className="rounded-lg border bg-background p-2 shadow-sm">
                  <div className="flex items-center gap-2">
                    <div className="h-2 w-2 rounded-full" style={{ backgroundColor: payload[0].payload.color }} />
                    <span className="text-sm font-medium">
                      {payload[0].name}: {payload[0].value}
                    </span>
                  </div>
                </div>
              )
            }
            return null
          }}
        />
      </PieChart>
    </ResponsiveContainer>
  )
}
