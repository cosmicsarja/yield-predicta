import { useEffect, useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Leaf, TrendingUp, Beaker } from "lucide-react";
import { fetchPredictionStats } from "@/lib/dashboard-data";

const PredictionCards = () => {
  const [stats, setStats] = useState({
    totalPredictions: 0,
    avgYield: 0,
    mostCommonCrop: "N/A",
  });

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const data = await fetchPredictionStats();
      setStats(data);
    } catch (error) {
      console.error("Stats fetch error:", error);
    }
  };

  return (
    <div className="grid gap-4 sm:grid-cols-3">
      <Card className="shadow-soft hover:shadow-medium transition-smooth">
        <CardHeader className="pb-2 flex flex-row items-center justify-between space-y-0">
          <CardTitle className="text-sm font-medium text-muted-foreground">Total Predictions</CardTitle>
          <div className="p-2 bg-primary/10 rounded-lg">
            <Leaf className="h-4 w-4 text-primary" />
          </div>
        </CardHeader>
        <CardContent>
          <p className="text-3xl font-bold">{stats.totalPredictions}</p>
          <CardDescription className="mt-1">Analyses saved locally</CardDescription>
        </CardContent>
      </Card>

      <Card className="shadow-soft hover:shadow-medium transition-smooth">
        <CardHeader className="pb-2 flex flex-row items-center justify-between space-y-0">
          <CardTitle className="text-sm font-medium text-muted-foreground">Avg. Yield</CardTitle>
          <div className="p-2 bg-accent/10 rounded-lg">
            <TrendingUp className="h-4 w-4 text-accent" />
          </div>
        </CardHeader>
        <CardContent>
          <p className="text-3xl font-bold">{stats.avgYield.toLocaleString()}</p>
          <CardDescription className="mt-1">kg/ha predicted</CardDescription>
        </CardContent>
      </Card>

      <Card className="shadow-soft hover:shadow-medium transition-smooth">
        <CardHeader className="pb-2 flex flex-row items-center justify-between space-y-0">
          <CardTitle className="text-sm font-medium text-muted-foreground">Top Crop</CardTitle>
          <div className="p-2 bg-secondary/10 rounded-lg">
            <Beaker className="h-4 w-4 text-secondary" />
          </div>
        </CardHeader>
        <CardContent>
          <p className="text-2xl font-bold truncate">{stats.mostCommonCrop}</p>
          <CardDescription className="mt-1">Most recommended</CardDescription>
        </CardContent>
      </Card>
    </div>
  );
};

export default PredictionCards;
