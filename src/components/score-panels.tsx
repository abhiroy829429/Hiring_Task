import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export function PrysmScore() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base">Prysm Score <span className="text-muted-foreground text-sm">• Why?</span></CardTitle>
        <div className="mt-2 h-2 w-full rounded bg-secondary">
          <div className="h-2 rounded bg-blue-600" style={{ width: "60%" }} />
        </div>
        <div className="text-xs text-right">60.49</div>
        <div className="text-sm text-muted-foreground mt-2">Prysm Rank: <b>4</b> (Out of 18)</div>
      </CardHeader>
      <CardContent>
        <button className="w-full rounded bg-blue-600 text-white py-2 text-sm shadow">Generate AI Report</button>
      </CardContent>
    </Card>
  );
}

export function ScoreCard() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base">Score Card</CardTitle>
      </CardHeader>
      <CardContent className="space-y-3 text-sm">
        <div className="flex items-center justify-between"><span>Performance</span><span className="rounded bg-secondary px-2 py-0.5 text-xs">Medium</span></div>
        <div className="flex items-center justify-between"><span>Valuation</span><span>8.0</span></div>
        <div className="flex items-center justify-between"><span>Growth</span><span>7.0</span></div>
      </CardContent>
    </Card>
  );
}

export default function ScorePanels() {
  return (
    <div className="flex flex-col gap-6">
      <PrysmScore />
      <ScoreCard />
    </div>
  );
}


