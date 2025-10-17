"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import defaultMetrics from "@/lib/default-metrics.json";
import { useEffect, useState } from "react";

type Metric = {
  id: string;
  name: string;
  value: number;
};

const DEFAULT_METRICS: Metric[] = (defaultMetrics as unknown as Metric[]);
const DEFAULT_IDS = new Set(DEFAULT_METRICS.map((m) => m.id));

const STORAGE_KEY = "custom-metrics";

export default function Metrics() {
  const [metrics, setMetrics] = useState<Metric[]>([]);
  const [name, setName] = useState("");
  const [value, setValue] = useState("");

  useEffect(() => {
    const raw = typeof window !== "undefined" ? localStorage.getItem(STORAGE_KEY) : null;
    if (raw) {
      try {
        const parsed: Metric[] = JSON.parse(raw);
        // Migration: drop any default metrics that were previously saved
        const customOnly = parsed.filter((m) => !DEFAULT_IDS.has(m.id));
        if (customOnly.length !== parsed.length) {
          // overwrite storage without defaults
          localStorage.setItem(STORAGE_KEY, JSON.stringify(customOnly));
        }
        setMetrics(customOnly);
        return;
      } catch {}
    }
    setMetrics([]);
  }, []);

  useEffect(() => {
    if (typeof window === "undefined") return;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(metrics));
  }, [metrics]);

  const addMetric = () => {
    if (!name.trim()) return;
    const parsed = Number(value);
    if (Number.isNaN(parsed)) return;
    setMetrics((m) => [
      ...m,
      { id: `${name.toLowerCase().replace(/[^a-z0-9]+/g, "-")}-${Date.now()}`.slice(0, 32), name: name.trim(), value: parsed },
    ]);
    setName("");
    setValue("");
  };

  const removeMetric = (id: string) => {
    setMetrics((m) => m.filter((x) => x.id !== id));
  };

  const formatValue = (id: string, v: number) => {
    if (id === "market_cap") {
      const billions = v / 1_000_000_000;
      return `${billions.toFixed(1)}B`;
    }
    if (id === "dividend_yield" || id === "roe") {
      return `${v}%`;
    }
    return String(v);
  };

  return (
    <Card className="w-full">
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="text-base font-medium">Custom Metrics</CardTitle>
          <Button variant="secondary" size="sm" onClick={() => { setMetrics([]); localStorage.removeItem(STORAGE_KEY); }}>Clear</Button>
        </div>
      </CardHeader>
      <CardContent>
        <div className="flex flex-col gap-4">
          <div className="flex gap-2 items-end flex-wrap">
            <div className="flex-1 min-w-[200px]">
              <label className="text-xs text-muted-foreground">Metric name</label>
              <Input value={name} onChange={(e) => setName(e.target.value)} placeholder="e.g. Beta" />
            </div>
            <div className="w-[160px]">
              <label className="text-xs text-muted-foreground">Value</label>
              <Input value={value} onChange={(e) => setValue(e.target.value)} placeholder="e.g. 1.12" />
            </div>
            <Button onClick={addMetric}>Add</Button>
          </div>
          <Separator />
          <div className="grid grid-cols-2 gap-3">
            {metrics.map((m) => (
              <div key={`${m.id}-tile`} className="rounded-md border p-3 h-[88px] flex flex-col justify-between">
                <div className="text-xs text-muted-foreground truncate">{m.name}</div>
                <div className="text-lg font-semibold">{formatValue(m.id, m.value)}</div>
              </div>
            ))}
          </div>
          <Separator />
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Name</TableHead>
                <TableHead className="text-right">Value</TableHead>
                <TableHead className="w-[80px]"></TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {metrics.map((m) => (
                <TableRow key={m.id}>
                  <TableCell>{m.name}</TableCell>
                  <TableCell className="text-right">{m.value}</TableCell>
                  <TableCell className="text-right">
                    <Button variant="secondary" size="sm" onClick={() => removeMetric(m.id)}>
                      Remove
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </CardContent>
    </Card>
  );
}


