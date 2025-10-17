import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

type Stat = {
  label: string;
  value: string;
  delta?: string;
};

const STATS: Stat[] = [
  { label: "Last Price", value: "$216.32", delta: "+0.82%" },
  { label: "Day Range", value: "$212.4 – $217.8" },
  { label: "Volume", value: "58.2M" },
  { label: "52W Range", value: "$164 – $232" },
];

export default function SummaryCard() {
  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle className="text-base font-medium">Summary</CardTitle>
      </CardHeader>
      <CardContent>
        <dl className="grid grid-cols-2 gap-3 text-sm">
          {STATS.map((s) => (
            <div key={s.label} className="flex flex-col">
              <dt className="text-muted-foreground">{s.label}</dt>
              <dd className="font-medium">
                {s.value}
                {s.delta ? <span className="ml-2 text-xs text-emerald-600 dark:text-emerald-400">{s.delta}</span> : null}
              </dd>
            </div>
          ))}
        </dl>
      </CardContent>
    </Card>
  );
}


