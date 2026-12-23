"use client";

import React from "react";

export interface ChartDatum {
  label: string;
  value: number;
}

export function OverviewChart({
  title,
  subtitle,
  data,
  valuePrefix = "",
}: {
  title: string;
  subtitle?: string;
  data: ChartDatum[];
  valuePrefix?: string;
}) {
  const max = Math.max(...data.map((d) => d.value), 1);

  return (
    <div className="editorial-card p-6">
      <div className="mb-5 flex items-baseline justify-between gap-2">
        <div>
          <h3 className="text-base font-bold text-foreground">{title}</h3>
          {subtitle && <p className="mt-0.5 text-xs text-muted-foreground">{subtitle}</p>}
        </div>
        <span className="font-mono text-[11px] text-muted-foreground">Live Metrics</span>
      </div>

      <div className="grid grid-cols-6 items-end gap-3 pt-4" style={{ height: 170 }}>
        {data.map((item) => {
          const pct = Math.max(8, Math.round((item.value / max) * 100));
          return (
            <div key={item.label} className="flex h-full flex-col items-center justify-end gap-2">
              <span className="font-mono text-[11px] font-medium tabular-nums text-foreground">
                {valuePrefix}
                {item.value}
              </span>
              <div className="flex w-full flex-1 items-end">
                <div
                  className="w-full rounded-t-md bg-primary/85 transition-all duration-500 hover:bg-primary"
                  style={{ height: `${pct}%` }}
                  title={`${item.label}: ${valuePrefix}${item.value}`}
                />
              </div>
              <span className="truncate font-mono text-[10px] text-muted-foreground">
                {item.label}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
