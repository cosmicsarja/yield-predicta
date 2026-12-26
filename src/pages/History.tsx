import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Eye, Calendar, History as HistoryIcon, Search, Sparkles, Trash2 } from "lucide-react";
import { toast } from "sonner";
import {
  deletePrediction,
  fetchPredictionHistory,
  type PredictionSummary,
} from "@/lib/dashboard-data";

const History = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [history, setHistory] = useState<PredictionSummary[]>([]);
  const [search, setSearch] = useState("");
  const [cropFilter, setCropFilter] = useState("All");

  useEffect(() => {
    fetchHistory();
  }, []);

  const fetchHistory = async () => {
    try {
      const data = await fetchPredictionHistory();
      setHistory(data);
    } catch (error: any) {
      console.error("Fetch error:", error);
      toast.error("Failed to load history");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: string) => {
    await deletePrediction(id);
    setHistory((prev) => prev.filter((item) => item.input.id !== id));
    toast.success("Prediction deleted");
  };

  const crops = useMemo(() => {
    const unique = new Set(history.map((item) => item.result?.best_crop).filter(Boolean) as string[]);
    return ["All", ...Array.from(unique)];
  }, [history]);

  const filteredHistory = useMemo(() => {
    return history.filter(({ input, result }) => {
      const cropName = result?.best_crop || "";
      const matchesCrop = cropFilter === "All" || cropName === cropFilter;
      const q = search.trim().toLowerCase();
      const matchesQuery =
        !q ||
        cropName.toLowerCase().includes(q) ||
        (input.previous_crop || "").toLowerCase().includes(q) ||
        (result?.fertilizer_plan || "").toLowerCase().includes(q);
      return matchesCrop && matchesQuery;
    });
  }, [history, search, cropFilter]);

  if (loading) {
    return (
      <div className="container mx-auto p-6 max-w-6xl">
        <div className="h-56 flex items-center justify-center text-muted-foreground animate-pulse">
          Loading history...
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto p-4 sm:p-6 max-w-6xl space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold flex items-center gap-2.5">
            <HistoryIcon className="h-7 w-7 text-primary" />
            Prediction History
          </h1>
          <p className="text-sm text-muted-foreground mt-1">
            Review, filter, and compare your saved crop and yield analyses
          </p>
        </div>
        <Button onClick={() => navigate("/new-prediction")} className="gap-2">
          <Sparkles className="h-4 w-4" />
          New Prediction
        </Button>
      </div>

      {history.length > 0 && (
        <div className="flex flex-col sm:flex-row gap-3 sm:items-center">
          <div className="relative flex-1">
            <Search className="h-4 w-4 text-muted-foreground absolute left-3 top-1/2 -translate-y-1/2" />
            <Input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by crop, previous crop, or fertilizer plan..."
              className="pl-9"
            />
          </div>
          <div className="flex flex-wrap gap-1.5">
            {crops.map((crop) => (
              <Button
                key={crop}
                type="button"
                variant={cropFilter === crop ? "default" : "outline"}
                size="sm"
                onClick={() => setCropFilter(crop)}
                className="h-8 text-xs rounded-full"
              >
                {crop}
              </Button>
            ))}
          </div>
        </div>
      )}

      {history.length === 0 ? (
        <Card className="shadow-soft border-dashed">
          <CardContent className="py-14 text-center space-y-4">
            <HistoryIcon className="h-12 w-12 mx-auto text-muted-foreground/40" />
            <div>
              <p className="font-medium text-foreground">No predictions saved yet</p>
              <p className="text-sm text-muted-foreground mt-1">
                Create your first analysis to track soil parameters and yield forecasts over time.
              </p>
            </div>
            <Button onClick={() => navigate("/new-prediction")} className="gap-2">
              <Sparkles className="h-4 w-4" />
              Create Prediction
            </Button>
          </CardContent>
        </Card>
      ) : filteredHistory.length === 0 ? (
        <Card className="shadow-soft">
          <CardContent className="py-12 text-center text-sm text-muted-foreground">
            No predictions match your current search or crop filter.
          </CardContent>
        </Card>
      ) : (
        <div className="grid gap-4">
          {filteredHistory.map(({ input, result }) => (
            <Card key={input.id} className="shadow-soft hover:shadow-medium transition-smooth">
              <CardHeader className="pb-3">
                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3">
                  <div>
                    <div className="flex items-center gap-2.5 flex-wrap">
                      <CardTitle className="text-lg">
                        {result?.best_crop || "Analysis"}
                      </CardTitle>
                      {input.previous_crop && (
                        <Badge variant="outline" className="text-xs">
                          Previous: {input.previous_crop}
                        </Badge>
                      )}
                    </div>
                    <CardDescription className="flex items-center gap-1.5 mt-1">
                      <Calendar className="h-3.5 w-3.5" />
                      {new Date(input.created_at).toLocaleDateString("en-US", {
                        year: "numeric",
                        month: "short",
                        day: "numeric",
                      })}
                    </CardDescription>
                  </div>
                  <div className="flex items-center gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => navigate(`/results/${input.id}`)}
                      className="gap-1.5"
                    >
                      <Eye className="h-4 w-4" />
                      View Details
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => handleDelete(input.id)}
                      className="text-muted-foreground hover:text-destructive"
                      title="Delete prediction"
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="grid gap-3 grid-cols-2 sm:grid-cols-4 pt-2 border-t text-sm">
                  <div>
                    <p className="text-xs text-muted-foreground">N-P-K (kg/ha)</p>
                    <p className="font-semibold">
                      {input.nitrogen} / {input.phosphorus} / {input.potassium}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">pH / Moisture</p>
                    <p className="font-semibold">
                      {input.ph_level} · {input.soil_moisture}%
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Climate</p>
                    <p className="font-semibold">
                      {input.temperature}°C · {input.rainfall} mm
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Expected Yield</p>
                    <p className="font-semibold text-primary">
                      {result ? `${result.yield_prediction.toLocaleString()} kg/ha` : "—"}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
};

export default History;
