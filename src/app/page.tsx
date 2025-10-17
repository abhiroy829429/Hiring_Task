import DetailsTabs from "@/components/details-tabs";
import PortfolioActions from "@/components/portfolio-actions";
import PriceChart from "@/components/price-chart";
import QuickMetricsRow from "@/components/quick-metrics-row";
import ScorePanels from "@/components/score-panels";
import StockHeader from "@/components/stock-header";

export default function Home() {
  return (
    <div className="min-h-screen p-4 sm:p-6 md:p-10 font-sans">
      <div className="container-wide mx-auto flex flex-col gap-4 md:gap-6">
        <header className="flex items-center justify-between">
          <h1 className="text-xl font-semibold tracking-tight">Prysm Dashboard</h1>
        </header>

        {/* Top header row */}
        <section className="grid grid-cols-1 lg:grid-cols-3 gap-4 md:gap-6">
          <div className="lg:col-span-2"><StockHeader /></div>
          <div className="lg:col-span-1"><PortfolioActions /></div>
        </section>

        {/* Quick metrics row */}
        <QuickMetricsRow />

        {/* Chart and right score panels */}
        <section className="grid grid-cols-1 lg:grid-cols-3 gap-4 md:gap-6">
          <div className="lg:col-span-2"><PriceChart /></div>
          <div className="lg:col-span-1 flex flex-col gap-6">
            <ScorePanels />
          </div>
        </section>

        {/* Details tabs */}
        <DetailsTabs />
      </div>
    </div>
  );
}
