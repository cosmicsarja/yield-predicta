import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import {
  ArrowLeft,
  Download,
  TrendingUp,
  Leaf,
  Beaker,
  Printer,
  Sparkles,
  CheckCircle2,
  AlertTriangle,
} from "lucide-react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import { toast } from "sonner";
import {
  fetchLatestPredictionDetail,
  fetchPredictionDetail,
  type AgriInputRecord,
  type AgriResultRecord,
} from "@/lib/dashboard-data";

const Results = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [input, setInput] = useState<AgriInputRecord | null>(null);
  const [result, setResult] = useState<AgriResultRecord | null>(null);

  useEffect(() => {
    fetchData();
  }, [id]);

  const fetchData = async () => {
    setLoading(true);
    try {
      const data = id ? await fetchPredictionDetail(id) : await fetchLatestPredictionDetail();
      if (!data) {
        setInput(null);
        setResult(null);
        return;
      }
      setInput(data.input);
      setResult(data.result);
    } catch (error: any) {
      console.error("Fetch error:", error);
      toast.error("Failed to load results");
    } finally {
      setLoading(false);
    }
  };

  const handleExport = () => {
    if (!input || !result) return;

    const content = `
AgriAdvisor — Prediction Report
Generated: ${new Date(input.created_at).toLocaleString()}

=== INPUT DATA ===
Nitrogen (N): ${input.nitrogen} kg/ha
Phosphorus (P): ${input.phosphorus} kg/ha
Potassium (K): ${input.potassium} kg/ha
pH Level: ${input.ph_level}
Temperature: ${input.temperature}°C
Rainfall: ${input.rainfall} mm
Soil Moisture: ${input.soil_moisture}%
Previous Crop: ${input.previous_crop || "N/A"}

=== RECOMMENDATIONS ===
Best Crop: ${result.best_crop}
Expected Yield: ${result.yield_prediction.toLocaleString()} kg/ha
Fertilizer Plan: ${result.fertilizer_plan}
    `.trim();

    const blob = new Blob([content], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `agriadvisor-report-${new Date(input.created_at).toISOString().split("T")[0]}.txt`;
    a.click();
    URL.revokeObjectURL(url);

    toast.success("Report downloaded");
  };

  if (loading) {
    return (
      <div className="container mx-auto p-6 max-w-6xl">
        <div className="h-64 flex items-center justify-center text-muted-foreground animate-pulse">
          Loading results...
        </div>
      </div>
    );
  }

  if (!input || !result) {
    return (
      <div className="container mx-auto p-6 max-w-3xl">
        <Card className="text-center py-14 shadow-soft">
          <CardContent className="space-y-4">
            <div className="w-14 h-14 mx-auto rounded-2xl bg-primary/10 flex items-center justify-center">
              <Sparkles className="h-7 w-7 text-primary" />
            </div>
            <div>
              <h2 className="text-xl font-semibold">No prediction results yet</h2>
              <p className="text-sm text-muted-foreground mt-1">
                Create your first analysis to view crop, yield, and fertilizer recommendations here.
              </p>
            </div>
            <div className="flex justify-center gap-3 pt-2">
              <Button onClick={() => navigate("/new-prediction")} className="gap-2">
                <Sparkles className="h-4 w-4" />
                New Prediction
              </Button>
              <Button variant="outline" onClick={() => navigate("/dashboard")}>
                Dashboard
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  const phStatus =
    input.ph_level < 6
      ? { label: "Acidic", ok: false }
      : input.ph_level > 7.5
      ? { label: "Alkaline", ok: false }
      : { label: "Optimal", ok: true };

  const moistureStatus =
    input.soil_moisture < 30
      ? { label: "Low", ok: false }
      : input.soil_moisture > 80
      ? { label: "High", ok: false }
      : { label: "Balanced", ok: true };

  const chartData = [
    { nutrient: "Nitrogen (N)", Current: input.nitrogen, Target: 90 },
    { nutrient: "Phosphorus (P)", Current: input.phosphorus, Target: 45 },
    { nutrient: "Potassium (K)", Current: input.potassium, Target: 45 },
  ];

  return (
    <div className="container mx-auto p-4 sm:p-6 max-w-6xl space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => navigate("/history")}
            className="-ml-2 mb-1 text-muted-foreground"
          >
            <ArrowLeft className="mr-1.5 h-4 w-4" />
            Back to History
          </Button>
          <h1 className="text-2xl sm:text-3xl font-bold">Prediction Results</h1>
          <p className="text-sm text-muted-foreground mt-0.5">
            Generated on {new Date(input.created_at).toLocaleString()}
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Button onClick={() => window.print()} variant="outline" size="sm" className="gap-1.5">
            <Printer className="h-4 w-4" />
            Print
          </Button>
          <Button onClick={handleExport} variant="outline" size="sm" className="gap-1.5">
            <Download className="h-4 w-4" />
            Export Report
          </Button>
          <Button onClick={() => navigate("/new-prediction")} size="sm" className="gap-1.5">
            <Sparkles className="h-4 w-4" />
            New Analysis
          </Button>
        </div>
      </div>

      {/* Primary KPI Cards */}
      <div className="grid gap-5 md:grid-cols-3">
        <Card className="shadow-soft border-primary/25 bg-gradient-to-br from-primary/5 to-transparent">
          <CardHeader className="pb-2">
            <div className="flex items-center gap-2">
              <div className="p-2 bg-primary/10 rounded-lg">
                <Leaf className="h-5 w-5 text-primary" />
              </div>
              <CardTitle className="text-base">Recommended Crop</CardTitle>
            </div>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold text-primary">{result.best_crop}</p>
            <CardDescription className="mt-1">
              Best fit for your soil NPK, pH, and climate profile
            </CardDescription>
          </CardContent>
        </Card>

        <Card className="shadow-soft border-accent/25 bg-gradient-to-br from-accent/5 to-transparent">
          <CardHeader className="pb-2">
            <div className="flex items-center gap-2">
              <div className="p-2 bg-accent/10 rounded-lg">
                <TrendingUp className="h-5 w-5 text-accent" />
              </div>
              <CardTitle className="text-base">Expected Yield</CardTitle>
            </div>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold text-accent">
              {Number(result.yield_prediction).toLocaleString()}
              <span className="text-sm font-normal text-muted-foreground ml-1.5">kg/ha</span>
            </p>
            <CardDescription className="mt-1">
              Estimated under standard field management
            </CardDescription>
          </CardContent>
        </Card>

        <Card className="shadow-soft border-secondary/25 bg-gradient-to-br from-secondary/5 to-transparent">
          <CardHeader className="pb-2">
            <div className="flex items-center gap-2">
              <div className="p-2 bg-secondary/10 rounded-lg">
                <Beaker className="h-5 w-5 text-secondary" />
              </div>
              <CardTitle className="text-base">Fertilizer Plan</CardTitle>
            </div>
          </CardHeader>
          <CardContent>
            <p className="text-base font-semibold leading-snug">{result.fertilizer_plan}</p>
            <CardDescription className="mt-2">
              Calculated from N-P-K deficits and pH correction
            </CardDescription>
          </CardContent>
        </Card>
      </div>

      {/* NPK Comparison Chart + Soil Health */}
      <div className="grid gap-5 lg:grid-cols-3">
        <Card className="lg:col-span-2 shadow-soft">
          <CardHeader>
            <CardTitle className="text-base">Soil Nutrient Balance (kg/ha)</CardTitle>
            <CardDescription>Your field values compared against recommended target levels</CardDescription>
          </CardHeader>
          <CardContent className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData} margin={{ top: 10, right: 12, left: -12, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" className="stroke-border" />
                <XAxis dataKey="nutrient" className="text-xs" />
                <YAxis className="text-xs" />
                <Tooltip />
                <Legend />
                <Bar dataKey="Current" fill="hsl(var(--primary))" radius={[6, 6, 0, 0]} />
                <Bar dataKey="Target" fill="hsl(var(--accent))" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="shadow-soft">
          <CardHeader>
            <CardTitle className="text-base">Field Health Check</CardTitle>
            <CardDescription>Quick diagnostic indicators</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {[
              { label: "Soil pH", value: `${input.ph_level}`, status: phStatus },
              { label: "Soil Moisture", value: `${input.soil_moisture}%`, status: moistureStatus },
              {
                label: "Temperature",
                value: `${input.temperature}°C`,
                status:
                  input.temperature >= 20 && input.temperature <= 30
                    ? { label: "Ideal", ok: true }
                    : { label: "Monitor", ok: false },
              },
              {
                label: "Rainfall",
                value: `${input.rainfall} mm`,
                status:
                  input.rainfall >= 100 && input.rainfall <= 250
                    ? { label: "Optimal", ok: true }
                    : { label: "Adjust", ok: false },
              },
            ].map((item) => (
              <div
                key={item.label}
                className="flex items-center justify-between p-3 rounded-lg border bg-muted/20"
              >
                <div>
                  <p className="text-xs text-muted-foreground">{item.label}</p>
                  <p className="font-semibold text-sm">{item.value}</p>
                </div>
                <Badge
                  variant={item.status.ok ? "secondary" : "outline"}
                  className={
                    item.status.ok
                      ? "gap-1 text-emerald-700 bg-emerald-500/10 border-emerald-500/20 dark:text-emerald-400"
                      : "gap-1 text-amber-700 bg-amber-500/10 border-amber-500/25 dark:text-amber-400"
                  }
                >
                  {item.status.ok ? (
                    <CheckCircle2 className="h-3 w-3" />
                  ) : (
                    <AlertTriangle className="h-3 w-3" />
                  )}
                  {item.status.label}
                </Badge>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      {/* Full Input Data Summary */}
      <Card className="shadow-soft">
        <CardHeader>
          <CardTitle className="text-base">Input Data Summary</CardTitle>
          <CardDescription>All parameters used for this analysis</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 grid-cols-2 sm:grid-cols-4">
            <div className="p-3 rounded-lg bg-muted/30">
              <p className="text-xs text-muted-foreground">Nitrogen (N)</p>
              <p className="text-lg font-semibold mt-0.5">{input.nitrogen} kg/ha</p>
            </div>
            <div className="p-3 rounded-lg bg-muted/30">
              <p className="text-xs text-muted-foreground">Phosphorus (P)</p>
              <p className="text-lg font-semibold mt-0.5">{input.phosphorus} kg/ha</p>
            </div>
            <div className="p-3 rounded-lg bg-muted/30">
              <p className="text-xs text-muted-foreground">Potassium (K)</p>
              <p className="text-lg font-semibold mt-0.5">{input.potassium} kg/ha</p>
            </div>
            <div className="p-3 rounded-lg bg-muted/30">
              <p className="text-xs text-muted-foreground">pH Level</p>
              <p className="text-lg font-semibold mt-0.5">{input.ph_level}</p>
            </div>
            <div className="p-3 rounded-lg bg-muted/30">
              <p className="text-xs text-muted-foreground">Temperature</p>
              <p className="text-lg font-semibold mt-0.5">{input.temperature}°C</p>
            </div>
            <div className="p-3 rounded-lg bg-muted/30">
              <p className="text-xs text-muted-foreground">Rainfall</p>
              <p className="text-lg font-semibold mt-0.5">{input.rainfall} mm</p>
            </div>
            <div className="p-3 rounded-lg bg-muted/30">
              <p className="text-xs text-muted-foreground">Soil Moisture</p>
              <p className="text-lg font-semibold mt-0.5">{input.soil_moisture}%</p>
            </div>
            <div className="p-3 rounded-lg bg-muted/30">
              <p className="text-xs text-muted-foreground">Previous Crop</p>
              <p className="text-lg font-semibold mt-0.5">{input.previous_crop || "—"}</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default Results;
