import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Plus,
  Sprout,
  BarChart3,
  Beaker,
  CloudSun,
  MessageCircle,
  MapPin,
  ArrowRight,
} from "lucide-react";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { useTranslation } from "react-i18next";
import PredictionCards from "@/components/dashboard/PredictionCards";
import RecentPredictions from "@/components/dashboard/RecentPredictions";
import { fetchPredictionHistory, type PredictionSummary } from "@/lib/dashboard-data";
import { loadProfile } from "@/lib/local-profile";

const QUICK_ACTIONS = [
  { title: "Crop Recommendation", desc: "Match soil & climate to crops", url: "/crop-recommendation", icon: Sprout, color: "text-emerald-600", bg: "bg-emerald-500/10" },
  { title: "Yield Prediction", desc: "Forecast harvest kg/ha", url: "/yield-prediction", icon: BarChart3, color: "text-sky-600", bg: "bg-sky-500/10" },
  { title: "Fertilizer Plan", desc: "Targeted NPK & pH dosing", url: "/fertilizer-plan", icon: Beaker, color: "text-amber-600", bg: "bg-amber-500/10" },
  { title: "Live Weather", desc: "7-day forecast & field tips", url: "/weather", icon: CloudSun, color: "text-blue-600", bg: "bg-blue-500/10" },
  { title: "Weather Map", desc: "Interactive radar layers", url: "/map", icon: MapPin, color: "text-violet-600", bg: "bg-violet-500/10" },
  { title: "AI Assistant", desc: "Ask agronomy questions", url: "/chat", icon: MessageCircle, color: "text-teal-600", bg: "bg-teal-500/10" },
];

const Dashboard = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [history, setHistory] = useState<PredictionSummary[]>([]);
  const profile = loadProfile();

  useEffect(() => {
    fetchPredictionHistory(8).then(setHistory).catch(() => {});
  }, []);

  const chartData = [...history]
    .reverse()
    .filter((item) => item.result !== null)
    .map((item) => ({
      date: new Date(item.input.created_at).toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
      }),
      yield: item.result!.yield_prediction,
      crop: item.result!.best_crop,
    }));

  const greetingName = profile.full_name.trim() ? `, ${profile.full_name.trim()}` : "";

  return (
    <div className="container mx-auto p-4 sm:p-6 max-w-7xl space-y-6">
      {/* Header Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 rounded-2xl border bg-gradient-to-r from-primary/10 via-card to-accent/10 p-6">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight">
            Welcome back{greetingName}
          </h1>
          <p className="text-sm text-muted-foreground mt-1">
            {profile.farm_location
              ? `Managing insights for ${profile.farm_location}`
              : t("dashboard.subtitle")}
          </p>
        </div>
        <Button
          size="lg"
          onClick={() => navigate("/new-prediction")}
          className="shadow-medium hover:shadow-strong transition-smooth gap-2 shrink-0"
        >
          <Plus className="h-5 w-5" />
          {t("common.startPredicting")}
        </Button>
      </div>

      {/* KPI Cards */}
      <PredictionCards />

      {/* Quick Actions */}
      <div>
        <h2 className="text-base font-semibold mb-3">{t("dashboard.quickActions")}</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
          {QUICK_ACTIONS.map(({ title, desc, url, icon: Icon, color, bg }) => (
            <button
              key={url}
              type="button"
              onClick={() => navigate(url)}
              className="group flex items-center gap-3.5 p-4 rounded-xl border bg-card hover:border-primary/40 hover:shadow-medium transition-all text-left"
            >
              <div className={`p-2.5 rounded-xl ${bg} shrink-0`}>
                <Icon className={`h-5 w-5 ${color}`} />
              </div>
              <div className="min-w-0 flex-1">
                <p className="font-semibold text-sm group-hover:text-primary transition-colors truncate">
                  {title}
                </p>
                <p className="text-xs text-muted-foreground truncate">{desc}</p>
              </div>
              <ArrowRight className="h-4 w-4 text-muted-foreground group-hover:text-primary group-hover:translate-x-0.5 transition-all shrink-0" />
            </button>
          ))}
        </div>
      </div>

      {/* Yield Trend + Recent Predictions */}
      <div className="grid gap-6 lg:grid-cols-5">
        <Card className="lg:col-span-3 shadow-soft">
          <CardHeader>
            <CardTitle className="text-base">Yield Forecast Trend</CardTitle>
            <CardDescription>
              Predicted output (kg/ha) across your recent field analyses
            </CardDescription>
          </CardHeader>
          <CardContent className="h-72">
            {chartData.length > 0 ? (
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={chartData} margin={{ top: 10, right: 12, left: -12, bottom: 0 }}>
                  <defs>
                    <linearGradient id="yieldGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.35} />
                      <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0.02} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" className="stroke-border" />
                  <XAxis dataKey="date" className="text-xs" />
                  <YAxis className="text-xs" />
                  <Tooltip
                    formatter={(value: number) => [`${value.toLocaleString()} kg/ha`, "Yield"]}
                  />
                  <Area
                    type="monotone"
                    dataKey="yield"
                    stroke="hsl(var(--primary))"
                    strokeWidth={2.5}
                    fill="url(#yieldGradient)"
                  />
                </AreaChart>
              </ResponsiveContainer>
            ) : (
              <div className="h-full flex flex-col items-center justify-center text-center text-muted-foreground border border-dashed rounded-xl p-6">
                <BarChart3 className="h-10 w-10 mb-2 opacity-30" />
                <p className="text-sm font-medium text-foreground">No trend data yet</p>
                <p className="text-xs mt-1 max-w-xs">
                  Run your first prediction to visualize expected yield forecasts here.
                </p>
              </div>
            )}
          </CardContent>
        </Card>

        <div className="lg:col-span-2">
          <RecentPredictions />
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
