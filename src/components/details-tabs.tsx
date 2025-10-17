"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export default function DetailsTabs() {
  const fundamentals = {
    market_cap: 2900000000000,
    pe_ratio: 35.8,
    eps_ttm: 6.42,
    dividend_yield: 0.5,
    debt_to_equity: 1.2,
  } as const;

  const technicals = {
    moving_average_20: 195.6,
    moving_average_50: 192.1,
    moving_average_200: 178.3,
    rsi_14: 52.3,
    macd: 0.68,
  } as const;

  const analysts = [
    { firm: "Alpha Broking", rating: "Buy", target: 230 },
    { firm: "Beta Securities", rating: "Hold", target: 215 },
    { firm: "Gamma Capital", rating: "Buy", target: 245 },
  ];

  const news = [
    {
      date: "2025-10-12",
      headline: "Company secures new supply agreement",
      url: "https://example.com/story-1",
    },
    {
      date: "2025-10-09",
      headline: "New product line announced for Q4",
      url: "https://example.com/story-2",
    },
  ];

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle className="text-base font-medium">Details</CardTitle>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue="fundamentals">
          <TabsList className="mb-4">
            <TabsTrigger value="fundamentals">Fundamentals</TabsTrigger>
            <TabsTrigger value="technicals">Technicals</TabsTrigger>
            <TabsTrigger value="analysts">Analysts</TabsTrigger>
            <TabsTrigger value="news">News</TabsTrigger>
          </TabsList>

          <TabsContent value="fundamentals">
            <Table>
              <TableBody>
                {Object.entries(fundamentals).map(([k, v]) => (
                  <TableRow key={k}>
                    <TableCell className="capitalize">{k.replaceAll("_", " ")}</TableCell>
                    <TableCell className="text-right">{String(v)}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TabsContent>

          <TabsContent value="technicals">
            <Table>
              <TableBody>
                {Object.entries(technicals).map(([k, v]) => (
                  <TableRow key={k}>
                    <TableCell className="capitalize">{k.replaceAll("_", " ")}</TableCell>
                    <TableCell className="text-right">{String(v)}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TabsContent>

          <TabsContent value="analysts">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Firm</TableHead>
                  <TableHead>Rating</TableHead>
                  <TableHead className="text-right">Target</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {analysts.map((a) => (
                  <TableRow key={a.firm}>
                    <TableCell>{a.firm}</TableCell>
                    <TableCell>{a.rating}</TableCell>
                    <TableCell className="text-right">${a.target}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TabsContent>

          <TabsContent value="news">
            <ul className="space-y-2">
              {news.map((n) => (
                <li key={n.url} className="text-sm">
                  <span className="text-muted-foreground mr-2">{n.date}</span>
                  <a className="underline" href={n.url} target="_blank" rel="noreferrer">
                    {n.headline}
                  </a>
                </li>
              ))}
            </ul>
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  );
}


