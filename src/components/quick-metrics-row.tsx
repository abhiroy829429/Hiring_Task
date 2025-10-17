import Metrics from "@/components/metrics";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import defaultMetrics from "@/lib/default-metrics.json";

export default function QuickMetricsRow() {
  const metrics = defaultMetrics as Array<{ id: string; name: string; value: number }>;
  const formatValue = (id: string, v: number) => {
    if (id === "market_cap") {
      const billions = v / 1_000_000_000;
      return `${billions.toFixed(1)}B`;
    }
    if (id === "dividend_yield" || id === "roe") return `${v}%`;
    return String(v);
  };
  return (
    <div className="grid grid-cols-1 lg:grid-cols-4 gap-4 md:gap-6">
      <Metrics />
      <Card className="lg:col-span-3">
        <CardHeader className="pb-2">
          <CardTitle className="text-sm font-medium">Key Metrics</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-3">
            {metrics.map((m) => (
              <div key={m.id} className="rounded-md border p-3 h-[88px] flex flex-col justify-between">
                <div className="text-xs text-muted-foreground truncate">{m.name}</div>
                <div className="text-lg font-semibold">{formatValue(m.id, m.value)}</div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}


