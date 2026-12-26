import { useEffect, useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  CloudSun,
  Droplets,
  Wind,
  Thermometer,
  Cloud,
  Loader2,
  Navigation,
  Sprout,
  Search,
  Map,
  Calendar,
  Waves,
} from "lucide-react";
import { toast } from "sonner";
import { fetchWeatherByCity, getFarmingRecommendations, type WeatherData } from "@/lib/weather";
import { loadProfile } from "@/lib/local-profile";
import { useTranslation } from "react-i18next";

const QUICK_CITIES = ["Bengaluru", "Pune", "Hyderabad", "New Delhi", "Mumbai", "Chennai"];

export default function WeatherUpdates() {
  const { t } = useTranslation();
  const [location, setLocation] = useState("");
  const [loading, setLoading] = useState(false);
  const [weather, setWeather] = useState<WeatherData | null>(null);

  const fetchWeather = async (city: string, silent = false) => {
    setLoading(true);
    try {
      const data = await fetchWeatherByCity(city);
      setWeather(data);
      setLocation(city);
      if (!silent) toast.success(`Loaded weather for ${data.location}`);
    } catch (error: any) {
      console.error("Weather fetch error:", error);
      toast.error(error.message || t("common.error"));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const savedLocation = loadProfile().farm_location?.trim();
    if (savedLocation) {
      fetchWeather(savedLocation.split(",")[0].trim(), true);
    }
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (location.trim()) {
      fetchWeather(location.trim());
    }
  };

  const recommendations = weather ? getFarmingRecommendations(weather) : [];

  const weatherCards = weather
    ? [
        { label: t("weather.temperature"), value: `${weather.temperature}°C`, icon: Thermometer, desc: t("weather.currentTemp"), color: "text-orange-500", bg: "bg-orange-500/10" },
        { label: t("weather.humidity"), value: `${weather.humidity}%`, icon: Droplets, desc: t("weather.relativeHumidity"), color: "text-blue-500", bg: "bg-blue-500/10" },
        { label: t("weather.windSpeed"), value: `${weather.windSpeed} km/h`, icon: Wind, desc: t("weather.currentWind"), color: "text-cyan-500", bg: "bg-cyan-500/10" },
        { label: t("weather.windDirection"), value: weather.windDirection, icon: Navigation, desc: t("weather.direction"), color: "text-violet-500", bg: "bg-violet-500/10" },
        { label: t("weather.cloudCover"), value: `${weather.cloudCover}%`, icon: Cloud, desc: t("weather.skyCoverage"), color: "text-slate-500", bg: "bg-slate-500/10" },
        { label: t("weather.rainfall"), value: `${weather.rainfall} mm`, icon: Droplets, desc: t("weather.currentPrecip"), color: "text-teal-500", bg: "bg-teal-500/10" },
        ...(weather.soilMoisture !== null
          ? [{ label: "Soil Moisture", value: `${weather.soilMoisture}%`, icon: Waves, desc: "Topsoil (0–1 cm)", color: "text-emerald-600", bg: "bg-emerald-500/10" }]
          : []),
      ]
    : [];

  return (
    <div className="container mx-auto p-4 sm:p-6 max-w-6xl space-y-6">
      <div>
        <h1 className="text-2xl sm:text-3xl font-bold flex items-center gap-2.5">
          <CloudSun className="h-7 w-7 text-primary" />
          {t("weather.title")}
        </h1>
        <p className="text-sm text-muted-foreground mt-1">{t("weather.liveInfo")}</p>
      </div>

      <Card className="shadow-soft">
        <CardHeader className="pb-3">
          <CardTitle className="flex items-center gap-2 text-base">
            <Search className="h-4 w-4 text-primary" />
            {t("weather.searchLocation")}
          </CardTitle>
          <CardDescription>{t("weather.enterCity")}</CardDescription>
        </CardHeader>
        <CardContent className="space-y-3">
          <form onSubmit={handleSubmit} className="flex gap-2">
            <Input
              placeholder={t("weather.searchPlaceholder")}
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              className="flex-1"
            />
            <Button type="submit" disabled={loading || !location.trim()} className="gap-2">
              {loading ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  <span className="hidden sm:inline">{t("common.loading")}</span>
                </>
              ) : (
                <>
                  <Search className="h-4 w-4" />
                  <span className="hidden sm:inline">{t("weather.search")}</span>
                </>
              )}
            </Button>
          </form>
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="text-xs text-muted-foreground mr-1">Quick select:</span>
            {QUICK_CITIES.map((city) => (
              <Button
                key={city}
                type="button"
                variant="outline"
                size="sm"
                disabled={loading}
                onClick={() => fetchWeather(city)}
                className="h-7 text-xs px-2.5 rounded-full"
              >
                {city}
              </Button>
            ))}
          </div>
        </CardContent>
      </Card>

      {!weather && !loading && (
        <Card className="border-dashed shadow-none">
          <CardContent className="text-center py-14 text-muted-foreground">
            <CloudSun className="h-14 w-14 mx-auto mb-3 opacity-30" />
            <p className="font-medium text-foreground">{t("weather.noWeatherYet")}</p>
            <p className="text-xs mt-1">
              Tip: Save your farm location in Profile or Settings to auto-load weather here.
            </p>
          </CardContent>
        </Card>
      )}

      {weather && (
        <div className="space-y-6">
          <div className="flex flex-wrap items-center gap-3">
            <h2 className="text-2xl font-semibold">{weather.location}</h2>
            <Badge className="bg-primary/10 text-primary hover:bg-primary/15 border border-primary/20">
              {weather.description}
            </Badge>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {weatherCards.map(({ label, value, icon: Icon, desc, color, bg }) => (
              <Card key={label} className="shadow-soft hover:shadow-medium transition-smooth">
                <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
                  <CardTitle className="text-xs font-medium text-muted-foreground">{label}</CardTitle>
                  <div className={`p-2 rounded-lg ${bg}`}>
                    <Icon className={`h-4 w-4 ${color}`} />
                  </div>
                </CardHeader>
                <CardContent>
                  <div className={`text-2xl font-bold ${color}`}>{value}</div>
                  <p className="text-[11px] text-muted-foreground mt-1">{desc}</p>
                </CardContent>
              </Card>
            ))}
          </div>

          {weather.forecast.length > 0 && (
            <Card className="shadow-soft">
              <CardHeader className="pb-3">
                <CardTitle className="flex items-center gap-2 text-base">
                  <Calendar className="h-4 w-4 text-primary" />
                  {t("weather.forecast")}
                </CardTitle>
                <CardDescription>Daily temperature range and rainfall outlook</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2.5">
                  {weather.forecast.map((day, idx) => (
                    <div
                      key={day.date}
                      className={`rounded-xl border p-3 text-center ${
                        idx === 0 ? "bg-primary/5 border-primary/30" : "bg-muted/30"
                      }`}
                    >
                      <p className="text-xs font-semibold">
                        {idx === 0
                          ? "Today"
                          : new Date(`${day.date}T00:00:00`).toLocaleDateString("en-US", {
                              weekday: "short",
                              day: "numeric",
                            })}
                      </p>
                      <p className="text-[11px] text-muted-foreground mt-1 truncate" title={day.description}>
                        {day.description}
                      </p>
                      <p className="text-sm font-bold mt-2">
                        {day.tempMax}°{" "}
                        <span className="text-xs font-normal text-muted-foreground">{day.tempMin}°</span>
                      </p>
                      <p className="text-[11px] text-blue-600 dark:text-blue-400 mt-1">
                        {day.precipitation} mm
                      </p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}

          <div className="grid md:grid-cols-2 gap-6">
            <Card className="h-full shadow-soft">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-base">
                  <Sprout className="h-5 w-5 text-primary" />
                  {t("weather.farmingRecs")}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2.5 text-sm">
                  {recommendations.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 p-3 rounded-lg bg-primary/5 border border-primary/15"
                    >
                      <span className="text-primary font-bold shrink-0">•</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>

            <Card className="overflow-hidden h-full flex flex-col shadow-soft">
              <CardHeader className="pb-2">
                <CardTitle className="flex items-center gap-2 text-base">
                  <Map className="h-5 w-5 text-primary" />
                  {t("weather.radarMap", "Local Weather Map")}
                </CardTitle>
              </CardHeader>
              <CardContent className="p-0 flex-1 relative min-h-[300px]">
                <iframe
                  key={`windy-${weather.latitude}-${weather.longitude}`}
                  src={`https://embed.windy.com/embed.html?type=map&location=coordinates&metricRain=mm&metricTemp=%C2%B0C&metricWind=km/h&zoom=6&overlay=rain&product=ecmwf&level=surface&lat=${weather.latitude}&lon=${weather.longitude}`}
                  title="Live Weather Map"
                  className="absolute inset-0 w-full h-full border-0"
                  allow="geolocation"
                  loading="lazy"
                />
              </CardContent>
            </Card>
          </div>
        </div>
      )}
    </div>
  );
}
