export type FmpIntraday = {
  date: string; // e.g. "2024-10-17 15:59:00"
  close: number;
  open?: number;
  high?: number;
  low?: number;
  volume?: number;
};

const FMP_BASE = "https://financialmodelingprep.com/api/v3";
const DEFAULT_SYMBOL = "AAPL";
const DEFAULT_INTERVAL = "1min"; // allowed: 1min, 5min, 15min, 30min, 1hour

export async function fetchIntraday(
  symbol: string = DEFAULT_SYMBOL,
  interval: string = DEFAULT_INTERVAL,
  apiKey: string = process.env.NEXT_PUBLIC_FMP_API_KEY || "demo"
): Promise<FmpIntraday[]> {
  const url = `${FMP_BASE}/historical-chart/${interval}/${encodeURIComponent(
    symbol
  )}?apikey=${apiKey}`;

  try {
    const res = await fetch(url, { cache: "no-store" });
    if (!res.ok) {
      // fall back for 401/403 and similar errors
      return generateDemoSeries();
    }
    const data = (await res.json()) as FmpIntraday[];
    return [...data].reverse();
  } catch {
    return generateDemoSeries();
  }
}

function generateDemoSeries(): FmpIntraday[] {
  // Generate ~120 points of a smoothed random walk for demo purposes
  const now = new Date();
  const points: FmpIntraday[] = [];
  let price = 200 + Math.random() * 20;
  for (let i = 0; i < 120; i++) {
    price += (Math.random() - 0.5) * 0.8; // gentle noise
    const t = new Date(now.getTime() - (119 - i) * 60 * 1000); // 1min spacing
    const open = price + (Math.random() - 0.5) * 0.4;
    const high = Math.max(price, open) + Math.random() * 0.3;
    const low = Math.min(price, open) - Math.random() * 0.3;
    points.push({
      date: t.toISOString().replace("T", " ").slice(0, 19),
      close: Number(price.toFixed(2)),
      open: Number(open.toFixed(2)),
      high: Number(high.toFixed(2)),
      low: Number(low.toFixed(2)),
      volume: 1000000 + Math.floor(Math.random() * 200000),
    });
  }
  return points;
}


