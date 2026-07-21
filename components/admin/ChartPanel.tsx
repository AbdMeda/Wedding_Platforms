"use client";

import { useId, useState } from "react";
import { formatCompact } from "@/lib/utils";
import { cn } from "@/lib/utils";

/* ————— Shared card chrome ————— */
export function Panel({
  title,
  subtitle,
  action,
  children,
  className,
}: {
  title: string;
  subtitle?: string;
  action?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <section className={cn("rounded-xl bg-pearl p-5 shadow-warm md:p-6", className)} aria-label={title}>
      <div className="mb-5 flex items-start justify-between gap-4">
        <div>
          <h2 className="font-body text-sm font-semibold text-soft-black">{title}</h2>
          {subtitle && <p className="mt-0.5 text-xs text-muted-stone">{subtitle}</p>}
        </div>
        {action}
      </div>
      {children}
    </section>
  );
}

/* ————— Line / area chart ————— */
export function LineChart({
  data,
  height = 220,
  formatValue = (v: number) => `$${formatCompact(v)}`,
}: {
  data: { label: string; value: number }[];
  height?: number;
  formatValue?: (v: number) => string;
}) {
  const gid = useId().replace(/[:]/g, "");
  const [hover, setHover] = useState<number | null>(null);
  const W = 640;
  const H = height;
  const PAD = { l: 44, r: 12, t: 12, b: 26 };
  const max = Math.max(...data.map((d) => d.value)) * 1.15;
  const x = (i: number) => PAD.l + (i / (data.length - 1)) * (W - PAD.l - PAD.r);
  const y = (v: number) => PAD.t + (1 - v / max) * (H - PAD.t - PAD.b);
  const path = data.map((d, i) => `${i === 0 ? "M" : "L"}${x(i).toFixed(1)},${y(d.value).toFixed(1)}`).join(" ");
  const area = `${path} L${x(data.length - 1)},${H - PAD.b} L${x(0)},${H - PAD.b} Z`;

  return (
    <div className="relative">
      <svg viewBox={`0 0 ${W} ${H}`} className="w-full" role="img" aria-label="Line chart">
        <defs>
          <linearGradient id={`fill-${gid}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#C4A46E" stopOpacity="0.28" />
            <stop offset="100%" stopColor="#C4A46E" stopOpacity="0" />
          </linearGradient>
        </defs>
        {[0.25, 0.5, 0.75, 1].map((f) => (
          <g key={f}>
            <line x1={PAD.l} x2={W - PAD.r} y1={y(max * f)} y2={y(max * f)} stroke="#EDE8DC" strokeWidth="1" />
            <text x={PAD.l - 6} y={y(max * f) + 3} textAnchor="end" fontSize="9" className="fill-muted-stone font-mono">
              {formatValue(Math.round(max * f))}
            </text>
          </g>
        ))}
        <path d={area} fill={`url(#fill-${gid})`} />
        <path d={path} fill="none" stroke="#C4A46E" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        {data.map((d, i) => (
          <g key={d.label}>
            <text x={x(i)} y={H - 8} textAnchor="middle" fontSize="9" className="fill-warm-gray font-body">
              {d.label}
            </text>
            <circle
              cx={x(i)}
              cy={y(d.value)}
              r={hover === i ? 5 : 3}
              fill="#FDFCF8"
              stroke="#B08E55"
              strokeWidth="2"
              className="transition-all duration-fast"
            />
            <rect
              x={x(i) - 22}
              y={0}
              width="44"
              height={H}
              fill="transparent"
              onMouseEnter={() => setHover(i)}
              onMouseLeave={() => setHover(null)}
            />
          </g>
        ))}
      </svg>
      {hover !== null && (
        <div
          className="glass-light pointer-events-none absolute z-10 -translate-x-1/2 rounded-lg px-3 py-2 text-center shadow-warm-md"
          style={{ left: `${(x(hover) / W) * 100}%`, top: 0 }}
          role="status"
        >
          <p className="text-[10px] tracking-caps text-warm-gray">{data[hover].label}</p>
          <p className="font-body text-sm font-semibold text-champagne-700">{formatValue(data[hover].value)}</p>
        </div>
      )}
    </div>
  );
}

/* ————— Donut chart ————— */
export function DonutChart({ data }: { data: { label: string; value: number; color: string }[] }) {
  const total = data.reduce((a, b) => a + b.value, 0);
  const R = 58;
  const C = 2 * Math.PI * R;
  let offset = 0;

  return (
    <div className="flex flex-col items-center gap-5">
      <svg viewBox="0 0 160 160" className="h-44 w-44" role="img" aria-label="Distribution chart">
        {data.map((d) => {
          const len = (d.value / total) * C;
          const el = (
            <circle
              key={d.label}
              cx="80"
              cy="80"
              r={R}
              fill="none"
              stroke={d.color}
              strokeWidth="18"
              strokeDasharray={`${len - 2} ${C - len + 2}`}
              strokeDashoffset={-offset}
              transform="rotate(-90 80 80)"
            />
          );
          offset += len;
          return el;
        })}
        <text x="80" y="76" textAnchor="middle" fontSize="22" fontWeight="600" className="fill-soft-black font-body">
          {total}
        </text>
        <text x="80" y="94" textAnchor="middle" fontSize="9" className="fill-warm-gray font-body">
          TOTAL
        </text>
      </svg>
      <ul className="grid w-full grid-cols-2 gap-x-4 gap-y-2">
        {data.map((d) => (
          <li key={d.label} className="flex items-center justify-between gap-2 text-xs">
            <span className="flex items-center gap-2 text-warm-gray">
              <span className="h-2.5 w-2.5 rounded-full" style={{ background: d.color }} aria-hidden />
              {d.label}
            </span>
            <span className="font-medium text-soft-black tabular-nums">{d.value}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

/* ————— Horizontal bar chart ————— */
export function BarChart({
  data,
  formatValue = (v: number) => `$${formatCompact(v)}`,
}: {
  data: { label: string; value: number }[];
  formatValue?: (v: number) => string;
}) {
  const max = Math.max(...data.map((d) => d.value));
  return (
    <ul className="space-y-4">
      {data.map((d) => (
        <li key={d.label}>
          <div className="mb-1.5 flex items-baseline justify-between text-xs">
            <span className="text-charcoal">{d.label}</span>
            <span className="font-medium text-champagne-700 tabular-nums">{formatValue(d.value)}</span>
          </div>
          <div className="h-2 overflow-hidden rounded-full bg-ivory-300">
            <div
              className="h-full rounded-full bg-gradient-gold transition-all duration-slower ease-luxury"
              style={{ width: `${(d.value / max) * 100}%` }}
            />
          </div>
        </li>
      ))}
    </ul>
  );
}

/* ————— Sparkline (KPI cards) ————— */
export function Sparkline({ points, positive = true }: { points: number[]; positive?: boolean }) {
  const W = 90;
  const H = 28;
  const max = Math.max(...points);
  const min = Math.min(...points);
  const range = max - min || 1;
  const path = points
    .map((p, i) => `${i === 0 ? "M" : "L"}${((i / (points.length - 1)) * W).toFixed(1)},${(H - 3 - ((p - min) / range) * (H - 6)).toFixed(1)}`)
    .join(" ");
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="h-7 w-[90px]" aria-hidden>
      <path d={path} fill="none" stroke={positive ? "#7A9E7E" : "#B07070"} strokeWidth="1.75" strokeLinecap="round" />
    </svg>
  );
}
