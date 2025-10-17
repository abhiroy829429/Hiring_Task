import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import Image from "next/image";

export default function StockHeader() {
  return (
    <Card className="w-full">
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Image src="/logo.png" alt="Company logo" width={40} height={40} className="rounded-md object-contain" />
            <div>
              <CardTitle className="text-base">Adani Power Limited</CardTitle>
              <div className="text-xs text-muted-foreground">ADANIPOWER</div>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Badge variant="secondary">🔔</Badge>
            <Badge variant="secondary">❤️</Badge>
            <Badge variant="secondary">💬 Chat</Badge>
          </div>
        </div>
      </CardHeader>
      <CardContent className="grid grid-cols-1 md:grid-cols-3 gap-3">
        <div className="flex flex-wrap gap-2 md:col-span-3">
          <Badge variant="secondary">Large Cap</Badge>
          <Badge variant="secondary">Sector: Utilities</Badge>
          <Badge variant="secondary">Industry: Power</Badge>
          <Badge variant="secondary">High impact news</Badge>
          <Badge variant="secondary">Latest Data: Today</Badge>
          <Badge variant="secondary">CAGR Forecast</Badge>
        </div>
        <div className="md:col-span-3">
          <div className="rounded-md border p-3">
            <div className="flex items-center justify-between text-xs text-muted-foreground">
              <span>52W low</span>
              <span>52W high</span>
            </div>
            <div className="mt-2 h-1 w-full rounded bg-secondary">
              <div className="h-1 rounded bg-[hsl(var(--chart-1))]" style={{ width: "60%" }} />
            </div>
            <div className="mt-2 flex items-center justify-between text-xs">
              <span className="text-emerald-600">from 52W low 73.26%</span>
              <span className="text-rose-600">to 52W high 18.06%</span>
            </div>
          </div>
        </div>
        <div className="col-span-1 md:col-span-3 text-sm text-muted-foreground">
          <div>About</div>
          <p className="mt-1 line-clamp-2">Adani Power Limited engages in power generation and distribution. This is placeholder text for the about section to mirror the wireframe.</p>
        </div>
      </CardContent>
    </Card>
  );
}


