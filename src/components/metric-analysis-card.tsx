import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

type Props = {
  title: string;
  status: "Overvalued" | "Undervalued" | "Neutral";
  rows: Array<{ label: string; value: string; muted?: string }>;
};

export default function MetricAnalysisCard({ title, status, rows }: Props) {
  const statusClasses =
    status === "Overvalued"
      ? "bg-rose-50 text-rose-700 border-rose-100"
      : status === "Undervalued"
      ? "bg-emerald-50 text-emerald-700 border-emerald-100"
      : "bg-secondary text-foreground border-transparent";
  return (
    <Card>
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <CardTitle className="text-base">{title} Analysis</CardTitle>
          <div className="flex items-center gap-2 text-xs">
            <button className="rounded-md border px-2 py-1">Ask AI</button>
            <div className="flex gap-1">
              {["6M", "1Y", "3Y", "5Y"].map((r, i) => (
                <button key={r} className="btn-range" data-active={i===1}>{r}</button>
              ))}
            </div>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className={`mb-3 rounded-md border p-3 ${statusClasses}`}>
          <div className="font-semibold">{status}</div>
          <div className="text-sm opacity-80">Current {title} Valuation Assessment</div>
        </div>
        <div className="grid grid-cols-3 gap-4 text-sm">
          {rows.map((r) => (
            <div key={r.label} className="rounded border p-2">
              <div className="text-muted-foreground text-xs">{r.label}</div>
              <div className="font-medium">{r.value}</div>
              {r.muted ? <div className="text-xs text-muted-foreground mt-1">{r.muted}</div> : null}
            </div>
          ))}
        </div>
        <div className="mt-4 rounded-md h-[140px] flex items-center justify-center text-xs relative overflow-hidden">
          <div className="absolute inset-0 bg-rose-50" />
          <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 h-8 bg-rose-100 border-y border-rose-200 flex items-center justify-center text-rose-700">Sell Zone</div>
        </div>
      </CardContent>
    </Card>
  );
}


