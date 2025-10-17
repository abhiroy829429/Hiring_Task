import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

export default function PortfolioActions() {
  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle className="text-base">₹709.40 ▲ +12.36</CardTitle>
      </CardHeader>
      <CardContent className="space-y-3 text-sm">
        <div className="rounded border p-3">
          <div>5% qty in Portfolio</div>
          <div className="text-muted-foreground">Weight: (example)</div>
          <div className="text-muted-foreground">Volume, Avg. Added price etc. details from your profile</div>
        </div>
        <Button className="w-full">Add to Basket</Button>
        <div className="grid grid-cols-2 gap-2">
          <div className="flex items-center gap-2">
            <Button className="flex-1" variant="default">Buy</Button>
            <Select defaultValue="mkt">
              <SelectTrigger className="w-[72px]"><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value="mkt">Mkt</SelectItem>
                <SelectItem value="lmt">Lmt</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="flex items-center gap-2">
            <Button className="flex-1" variant="secondary">Sell</Button>
            <Select defaultValue="mkt">
              <SelectTrigger className="w-[72px]"><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value="mkt">Mkt</SelectItem>
                <SelectItem value="lmt">Lmt</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}


