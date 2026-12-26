import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Eye, Calendar, Sparkles } from "lucide-react";
import { fetchPredictionHistory, type PredictionSummary } from "@/lib/dashboard-data";

const RecentPredictions = () => {
  const navigate = useNavigate();
  const [recent, setRecent] = useState<PredictionSummary[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchRecent();
  }, []);

  const fetchRecent = async () => {
    try {
      const data = await fetchPredictionHistory(4);
      setRecent(data);
    } catch (error) {
      console.error("Fetch recent error:", error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <Card className="shadow-soft h-full">
        <CardContent className="py-12 text-center text-sm text-muted-foreground animate-pulse">
          Loading recent predictions...
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="shadow-soft h-full flex flex-col">
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between gap-2">
          <div>
            <CardTitle className="text-base">Recent Predictions</CardTitle>
            <CardDescription>Your latest field analyses</CardDescription>
          </div>
          {recent.length > 0 && (
            <Button variant="ghost" size="sm" onClick={() => navigate("/history")}>
              View All
            </Button>
          )}
        </div>
      </CardHeader>
      <CardContent className="flex-1 flex flex-col justify-center">
        {recent.length === 0 ? (
          <div className="py-8 text-center space-y-3">
            <p className="text-sm text-muted-foreground">
              No predictions yet. Run your first analysis to get started.
            </p>
            <Button size="sm" onClick={() => navigate("/new-prediction")} className="gap-1.5">
              <Sparkles className="h-4 w-4" />
              Create First Prediction
            </Button>
          </div>
        ) : (
          <div className="space-y-2.5">
            {recent.map(({ input, result }) => (
              <div
                key={input.id}
                className="flex items-center justify-between gap-2 p-3 rounded-lg border bg-muted/20 hover:bg-muted/40 transition-colors"
              >
                <div className="min-w-0">
                  <p className="font-semibold text-sm truncate">
                    {result?.best_crop || "Analysis"}
                  </p>
                  <div className="flex items-center gap-3 text-xs text-muted-foreground mt-0.5">
                    <span className="flex items-center gap-1">
                      <Calendar className="h-3 w-3" />
                      {new Date(input.created_at).toLocaleDateString()}
                    </span>
                    {result && (
                      <span className="text-primary font-medium">
                        {result.yield_prediction.toLocaleString()} kg/ha
                      </span>
                    )}
                  </div>
                </div>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => navigate(`/results/${input.id}`)}
                  className="shrink-0 h-8 px-2.5"
                >
                  <Eye className="h-3.5 w-3.5 mr-1" />
                  View
                </Button>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default RecentPredictions;
