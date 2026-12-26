import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { CloudSun, FlaskConical, Loader2, Sparkles, Sprout, Wand2 } from "lucide-react";
import { toast } from "sonner";
import { createPrediction } from "@/lib/dashboard-data";
import { fetchWeatherByCity } from "@/lib/weather";
import { loadProfile } from "@/lib/local-profile";

interface PredictionFormProps {
  submitLabel: string;
  defaultSample?: {
    nitrogen: string;
    phosphorus: string;
    potassium: string;
    ph_level: string;
    temperature: string;
    rainfall: string;
    soil_moisture: string;
    previous_crop: string;
  };
}

const DEFAULT_SAMPLE = {
  nitrogen: "85",
  phosphorus: "42",
  potassium: "43",
  ph_level: "6.5",
  temperature: "26",
  rainfall: "180",
  soil_moisture: "60",
  previous_crop: "Rice",
};

export function PredictionForm({ submitLabel, defaultSample = DEFAULT_SAMPLE }: PredictionFormProps) {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [weatherLoading, setWeatherLoading] = useState(false);
  const [cityInput, setCityInput] = useState(() => loadProfile().farm_location || "");
  const [formData, setFormData] = useState({
    nitrogen: "",
    phosphorus: "",
    potassium: "",
    ph_level: "",
    temperature: "",
    rainfall: "",
    soil_moisture: "",
    previous_crop: "",
  });

  const handleFillSample = () => {
    setFormData(defaultSample);
    toast.success("Sample field parameters loaded");
  };

  const handleFillWeather = async () => {
    const query = cityInput.trim();
    if (!query) {
      toast.error("Enter a city name first to fetch live weather");
      return;
    }

    setWeatherLoading(true);
    try {
      const weather = await fetchWeatherByCity(query);
      setFormData((prev) => ({
        ...prev,
        temperature: weather.temperature.toString(),
        rainfall: Math.max(prev.rainfall ? Number(prev.rainfall) : 0, Math.round(weather.rainfall * 30 || 120)).toString(),
        soil_moisture: (weather.soilMoisture ?? (prev.soil_moisture ? Number(prev.soil_moisture) : 50)).toString(),
      }));
      toast.success(`Updated weather values from ${weather.location}`);
    } catch (error: any) {
      toast.error(error?.message || "Could not fetch weather for that location");
    } finally {
      setWeatherLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const prediction = await createPrediction({
        nitrogen: parseFloat(formData.nitrogen),
        phosphorus: parseFloat(formData.phosphorus),
        potassium: parseFloat(formData.potassium),
        ph_level: parseFloat(formData.ph_level),
        temperature: parseFloat(formData.temperature),
        rainfall: parseFloat(formData.rainfall),
        soil_moisture: parseFloat(formData.soil_moisture),
        previous_crop: formData.previous_crop.trim() || null,
      });

      toast.success("Prediction generated successfully");
      navigate(`/results/${prediction.input.id}`);
    } catch (error: any) {
      console.error("Prediction error:", error);
      toast.error(error?.message || "Failed to generate prediction");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Quick Helpers */}
      <Card className="bg-muted/40 border-dashed shadow-none">
        <CardContent className="p-4 flex flex-col sm:flex-row gap-3 sm:items-center sm:justify-between">
          <div className="flex items-center gap-2 flex-1 min-w-0">
            <CloudSun className="h-4 w-4 text-primary shrink-0" />
            <Input
              value={cityInput}
              onChange={(e) => setCityInput(e.target.value)}
              placeholder="City for live weather auto-fill (e.g., Pune)"
              className="h-9 bg-background"
            />
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={handleFillWeather}
              disabled={weatherLoading}
              className="shrink-0 gap-1.5"
            >
              {weatherLoading ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <CloudSun className="h-3.5 w-3.5" />}
              Fill Weather
            </Button>
          </div>
          <Button
            type="button"
            variant="secondary"
            size="sm"
            onClick={handleFillSample}
            className="shrink-0 gap-1.5"
          >
            <Wand2 className="h-3.5 w-3.5" />
            Load Sample Data
          </Button>
        </CardContent>
      </Card>

      {/* Soil Parameters */}
      <Card className="shadow-soft">
        <CardHeader className="pb-4">
          <CardTitle className="text-lg flex items-center gap-2">
            <FlaskConical className="h-5 w-5 text-primary" />
            Soil Parameters
          </CardTitle>
          <CardDescription>
            Enter NPK nutrient levels (kg/ha) and soil pH from your latest test
          </CardDescription>
        </CardHeader>
        <CardContent className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor="nitrogen">Nitrogen (N) — kg/ha</Label>
            <Input
              id="nitrogen"
              type="number"
              step="0.01"
              min="0"
              max="300"
              placeholder="e.g., 90 (optimal ~80–100)"
              required
              value={formData.nitrogen}
              onChange={(e) => setFormData({ ...formData, nitrogen: e.target.value })}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="phosphorus">Phosphorus (P) — kg/ha</Label>
            <Input
              id="phosphorus"
              type="number"
              step="0.01"
              min="0"
              max="300"
              placeholder="e.g., 42 (optimal ~40–60)"
              required
              value={formData.phosphorus}
              onChange={(e) => setFormData({ ...formData, phosphorus: e.target.value })}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="potassium">Potassium (K) — kg/ha</Label>
            <Input
              id="potassium"
              type="number"
              step="0.01"
              min="0"
              max="300"
              placeholder="e.g., 43 (optimal ~40–60)"
              required
              value={formData.potassium}
              onChange={(e) => setFormData({ ...formData, potassium: e.target.value })}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="ph_level">Soil pH Level</Label>
            <Input
              id="ph_level"
              type="number"
              step="0.1"
              min="0"
              max="14"
              placeholder="e.g., 6.5 (optimal 6.0–7.5)"
              required
              value={formData.ph_level}
              onChange={(e) => setFormData({ ...formData, ph_level: e.target.value })}
            />
          </div>
        </CardContent>
      </Card>

      {/* Climate & Field Details */}
      <Card className="shadow-soft">
        <CardHeader className="pb-4">
          <CardTitle className="text-lg flex items-center gap-2">
            <Sprout className="h-5 w-5 text-primary" />
            Weather &amp; Field Conditions
          </CardTitle>
          <CardDescription>
            Local climate averages, soil moisture, and optional crop rotation context
          </CardDescription>
        </CardHeader>
        <CardContent className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor="temperature">Temperature (°C)</Label>
            <Input
              id="temperature"
              type="number"
              step="0.1"
              min="-10"
              max="60"
              placeholder="e.g., 26"
              required
              value={formData.temperature}
              onChange={(e) => setFormData({ ...formData, temperature: e.target.value })}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="rainfall">Rainfall (mm)</Label>
            <Input
              id="rainfall"
              type="number"
              step="0.1"
              min="0"
              max="2000"
              placeholder="e.g., 180"
              required
              value={formData.rainfall}
              onChange={(e) => setFormData({ ...formData, rainfall: e.target.value })}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="soil_moisture">Soil Moisture (%)</Label>
            <Input
              id="soil_moisture"
              type="number"
              step="0.1"
              min="0"
              max="100"
              placeholder="e.g., 55"
              required
              value={formData.soil_moisture}
              onChange={(e) => setFormData({ ...formData, soil_moisture: e.target.value })}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="previous_crop">Previous Crop (Optional)</Label>
            <Input
              id="previous_crop"
              type="text"
              placeholder="e.g., Rice, Wheat, Pulses"
              value={formData.previous_crop}
              onChange={(e) => setFormData({ ...formData, previous_crop: e.target.value })}
            />
          </div>
        </CardContent>
      </Card>

      <div className="flex flex-col-reverse sm:flex-row justify-end gap-3">
        <Button
          type="button"
          variant="outline"
          onClick={() => navigate("/dashboard")}
          disabled={loading}
        >
          Cancel
        </Button>
        <Button type="submit" size="lg" disabled={loading} className="gap-2 shadow-medium">
          {loading ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              Analyzing...
            </>
          ) : (
            <>
              <Sparkles className="h-4 w-4" />
              {submitLabel}
            </>
          )}
        </Button>
      </div>
    </form>
  );
}
