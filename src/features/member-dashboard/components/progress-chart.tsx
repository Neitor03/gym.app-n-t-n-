"use client";

/**
 * Simple SVG line chart for weight (or numeric metric) over time.
 * No external chart library; clear and scannable for members.
 */
interface DataPoint {
  date: string;
  value: number;
  label: string;
}

const CHART_WIDTH = 280;
const CHART_HEIGHT = 140;
const PADDING = { top: 8, right: 8, bottom: 24, left: 36 };

function parseValue(valueStr: string): number | null {
  const num = parseFloat(valueStr.replace(",", ".").replace(/[^\d.-]/g, ""));
  return Number.isFinite(num) ? num : null;
}

export function ProgressChart({
  data,
  unit,
  title,
}: {
  data: { date: string; value: string; note?: string }[];
  unit: string;
  title: string;
}) {
  const points: DataPoint[] = [...data]
    .reverse()
    .map((d) => {
      const v = parseValue(d.value);
      return v != null ? { date: d.date, value: v, label: d.value } : null;
    })
    .filter((p): p is DataPoint => p != null);

  if (points.length === 0) return null;

  const values = points.map((p) => p.value);
  const min = Math.min(...values);
  const max = Math.max(...values);
  const range = max - min || 1;
  const chartW = CHART_WIDTH - PADDING.left - PADDING.right;
  const chartH = CHART_HEIGHT - PADDING.top - PADDING.bottom;

  const xScale = (i: number) => PADDING.left + (i / Math.max(points.length - 1, 1)) * chartW;
  const yScale = (v: number) => PADDING.top + chartH - ((v - min) / range) * chartH;

  const pathD = points
    .map((p, i) => `${i === 0 ? "M" : "L"} ${xScale(i)} ${yScale(p.value)}`)
    .join(" ");

  return (
    <div className="space-y-2">
      <p className="text-sm font-medium text-foreground">{title}</p>
      <svg
        width={CHART_WIDTH}
        height={CHART_HEIGHT}
        className="overflow-visible"
        aria-label={`Gráfico de evolución: ${title}`}
      >
        <path
          d={pathD}
          fill="none"
          stroke="hsl(var(--primary))"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {points.map((p, i) => (
          <circle
            key={p.date}
            cx={xScale(i)}
            cy={yScale(p.value)}
            r="4"
            fill="hsl(var(--primary))"
            className="stroke-background stroke-2"
          />
        ))}
        {points.map((p, i) => {
          const parts = p.date.split(/\s+/);
          const shortDate = parts.length >= 2 ? `${parts[0]} ${parts[1]}` : p.date;
          return (
            <text
              key={`label-${p.date}-${i}`}
              x={xScale(i)}
              y={CHART_HEIGHT - 4}
              textAnchor="middle"
              className="fill-muted-foreground text-[10px]"
            >
              {shortDate}
            </text>
          );
        })}
        <text
          x={PADDING.left - 4}
          y={PADDING.top + chartH / 2}
          textAnchor="end"
          className="fill-muted-foreground text-[10px]"
        >
          {unit}
        </text>
      </svg>
      <div className="flex justify-between text-xs text-muted-foreground">
        <span>{points[0]?.label ?? "—"}</span>
        <span>{points[points.length - 1]?.label ?? "—"}</span>
      </div>
    </div>
  );
}
