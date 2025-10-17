"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";
import { fetchIntraday, type FmpIntraday } from "@/lib/api";
import { useEffect, useMemo, useState } from "react";
import {
  Area,
  AreaChart,
  CartesianGrid,
  Line,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

type Props = {
  defaultSymbol?: string;
};

const SYMBOLS = ["AAPL", "MSFT", "GOOGL", "NVDA", "AMZN"];
const INTERVALS = ["1min", "5min", "15min", "30min", "1hour"] as const;
type Interval = (typeof INTERVALS)[number];
type Overlay = "none" | "sma20" | "sma20+sma50";
const RANGES = ["1D", "1W", "1M", "1Y", "3Y", "5Y", "10Y"];

export function PriceChart({ defaultSymbol = "AAPL" }: Props) {
  const [symbol, setSymbol] = useState<string>(defaultSymbol);
  const [data, setData] = useState<FmpIntraday[] | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [interval, setInterval] = useState<Interval>("1min");
  const [overlay, setOverlay] = useState<Overlay>("none");

  useEffect(() => {
    let cancelled = false;
    setError(null);
    setData(null);
    fetchIntraday(symbol, interval)
      .then((d) => {
        if (!cancelled) setData(d);
      })
      .catch((e) => {
        if (!cancelled) setError(e.message || "Failed to load data");
      });
    return () => {
      cancelled = true;
    };
  }, [symbol, interval]);

  const chartData = useMemo(() => {
    if (!data) return [] as { t: string; close: number }[];
    return data.map((d) => ({ t: new Date(d.date).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }), close: d.close }));
  }, [data]);

  const withSMA = useMemo(() => {
    if (!data) return [] as { t: string; close: number; sma20?: number; sma50?: number }[];
    const closes = data.map((d) => d.close);
    const computeSMA = (period: number) =>
      closes.map((_, i) => {
        if (i + 1 < period) return undefined;
        const slice = closes.slice(i + 1 - period, i + 1);
        const sum = slice.reduce((acc, v) => acc + v, 0);
        return sum / period;
      });
    const sma20 = computeSMA(20);
    const sma50 = computeSMA(50);
    return data.map((d, i) => ({
      t: new Date(d.date).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      close: d.close,
      sma20: sma20[i],
      sma50: sma50[i],
    }));
  }, [data]);

  return (
    <Card className="w-full">
      <CardHeader className="flex flex-row items-center justify-between space-y-0">
        <CardTitle className="text-base font-medium">Price - {symbol}</CardTitle>
        <div className="flex items-center gap-2">
          <Select value={symbol} onValueChange={setSymbol}>
            <SelectTrigger className="w-[110px]">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {SYMBOLS.map((s) => (
                <SelectItem key={s} value={s}>
                  {s}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Select value={interval} onValueChange={(v) => setInterval(v as Interval)}>
            <SelectTrigger className="w-[110px]">
              <SelectValue placeholder="Interval" />
            </SelectTrigger>
            <SelectContent>
              {INTERVALS.map((i) => (
                <SelectItem key={i} value={i}>
                  {i}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Select value={overlay} onValueChange={(v) => setOverlay(v as Overlay)}>
            <SelectTrigger className="w-[140px]">
              <SelectValue placeholder="Overlay" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="none">No Overlay</SelectItem>
              <SelectItem value="sma20">SMA 20</SelectItem>
              <SelectItem value="sma20+sma50">SMA 20 + 50</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </CardHeader>
      <CardContent className="h-[300px] sm:h-[340px] md:h-[360px]">
        <div className="mb-2 flex items-center justify-between text-xs">
          <div className="chip">+15.41%</div>
          <div className="flex gap-1">
            {RANGES.map((r, idx) => (
              <button key={r} className="btn-range" data-active={idx===2}>{r}</button>
            ))}
          </div>
        </div>
        {error ? (
          <div className="text-sm text-destructive">{error}</div>
        ) : !data ? (
          <Skeleton className="w-full h-full" />
        ) : (
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={overlay === "none" ? chartData : withSMA} margin={{ left: 8, right: 8, top: 8, bottom: 8 }}>
              <defs>
                <linearGradient id="priceFill" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#22c55e" stopOpacity={0.35} />
                  <stop offset="100%" stopColor="#22c55e" stopOpacity={0.04} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--chart-4))" />
              <XAxis dataKey="t" tick={{ fontSize: 10 }} height={28} />
              <YAxis tick={{ fontSize: 10 }} width={40} domain={["dataMin", "dataMax"]} />
              <Tooltip
                formatter={(v: number) => v.toFixed(2)}
                contentStyle={{ borderRadius: 8, borderColor: 'hsl(var(--border))' }}
                labelClassName="text-xs"
              />
              <Area
                type="monotone"
                dataKey="close"
                stroke="#22c55e"
                fill="url(#priceFill)"
                strokeWidth={3}
                activeDot={{ r: 3, strokeWidth: 2, stroke: 'white' }}
                dot={false}
                isAnimationActive
              />
              {overlay !== "none" && (
                <Line type="monotone" dataKey="sma20" stroke="hsl(var(--chart-3))" dot={false} strokeWidth={1.5} />
              )}
              {overlay === "sma20+sma50" && (
                <Line type="monotone" dataKey="sma50" stroke="hsl(var(--chart-2))" dot={false} strokeWidth={1.5} />
              )}
            </AreaChart>
          </ResponsiveContainer>
        )}
      </CardContent>
    </Card>
  );
}

export default PriceChart;


