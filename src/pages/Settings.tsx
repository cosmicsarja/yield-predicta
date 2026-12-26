import { useState, useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Settings as SettingsIcon,
  User,
  MapPin,
  Loader2,
  Languages,
  Save,
  Download,
  Trash2,
  CheckCircle2,
} from "lucide-react";
import { toast } from "sonner";
import { useTranslation } from "react-i18next";
import { LanguageSelector } from "@/components/LanguageSelector";
import { ThemeToggle } from "@/components/ThemeToggle";
import { loadProfile, saveProfile } from "@/lib/local-profile";
import { clearAllPredictions, exportAllPredictions } from "@/lib/dashboard-data";

export default function Settings() {
  const { t } = useTranslation();
  const [loading, setLoading] = useState(false);
  const [profile, setProfile] = useState({
    full_name: "",
    farm_location: "",
    farm_size: "",
  });

  useEffect(() => {
    const data = loadProfile();
    setProfile({
      full_name: data.full_name,
      farm_location: data.farm_location,
      farm_size: data.farm_size,
    });
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      saveProfile({
        full_name: profile.full_name.trim(),
        farm_location: profile.farm_location.trim(),
        farm_size: profile.farm_size.trim(),
      });
      toast.success(t("common.success"));
    } catch (error: any) {
      toast.error(error.message || t("common.error"));
    } finally {
      setLoading(false);
    }
  };

  const handleExportData = () => {
    const json = exportAllPredictions();
    const blob = new Blob([json], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `agriadvisor-predictions-${new Date().toISOString().split("T")[0]}.json`;
    a.click();
    URL.revokeObjectURL(url);
    toast.success("Predictions exported as JSON");
  };

  const handleClearData = async () => {
    if (!window.confirm("Delete all saved predictions stored in this browser?")) return;
    await clearAllPredictions();
    toast.success("All saved predictions cleared");
  };

  return (
    <div className="container mx-auto p-4 sm:p-6 max-w-3xl space-y-6">
      <div>
        <h1 className="text-2xl sm:text-3xl font-bold flex items-center gap-2.5">
          <SettingsIcon className="h-7 w-7 text-primary" />
          {t("settings.title")}
        </h1>
        <p className="text-sm text-muted-foreground mt-1">{t("settings.subtitle")}</p>
      </div>

      {/* Profile Defaults */}
      <Card className="shadow-soft">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base">
            <User className="h-4 w-4 text-primary" />
            {t("settings.profileInfo")}
          </CardTitle>
          <CardDescription>{t("settings.profileDesc")}</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="full_name">{t("settings.fullName")}</Label>
              <Input
                id="full_name"
                type="text"
                value={profile.full_name}
                onChange={(e) => setProfile({ ...profile, full_name: e.target.value })}
                placeholder={t("settings.namePlaceholder")}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="farm_location" className="flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5" />
                {t("settings.farmLocation")}
              </Label>
              <Input
                id="farm_location"
                type="text"
                value={profile.farm_location}
                onChange={(e) => setProfile({ ...profile, farm_location: e.target.value })}
                placeholder={t("settings.locationPlaceholder")}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="farm_size">{t("settings.farmSize")}</Label>
              <Input
                id="farm_size"
                type="number"
                step="0.01"
                min="0"
                value={profile.farm_size}
                onChange={(e) => setProfile({ ...profile, farm_size: e.target.value })}
                placeholder={t("settings.sizePlaceholder")}
              />
            </div>

            <Button type="submit" className="w-full sm:w-auto gap-2" disabled={loading}>
              {loading ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  {t("common.saving")}
                </>
              ) : (
                <>
                  <Save className="h-4 w-4" />
                  {t("common.saveChanges")}
                </>
              )}
            </Button>
          </form>
        </CardContent>
      </Card>

      {/* Language & Appearance */}
      <Card className="shadow-soft">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base">
            <Languages className="h-4 w-4 text-primary" />
            {t("settings.languageSettings")}
          </CardTitle>
          <CardDescription>{t("settings.languageDesc")}</CardDescription>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="flex items-center justify-between p-4 bg-muted/40 rounded-xl border">
            <div>
              <p className="font-medium text-sm">{t("common.language")}</p>
              <p className="text-xs text-muted-foreground mt-0.5">22 regional &amp; global languages</p>
            </div>
            <LanguageSelector />
          </div>
          <div className="flex items-center justify-between p-4 bg-muted/40 rounded-xl border">
            <div>
              <p className="font-medium text-sm">{t("settings.theme")}</p>
              <p className="text-xs text-muted-foreground mt-0.5">{t("settings.themeDesc")}</p>
            </div>
            <ThemeToggle />
          </div>
        </CardContent>
      </Card>

      {/* Weather Integration */}
      <Card className="shadow-soft">
        <CardHeader>
          <div className="flex items-center justify-between gap-2">
            <div>
              <CardTitle className="text-base">{t("settings.weatherIntegration")}</CardTitle>
              <CardDescription className="mt-1">{t("settings.weatherDesc")}</CardDescription>
            </div>
            <Badge className="gap-1 bg-emerald-500/10 text-emerald-700 border border-emerald-500/20 dark:text-emerald-400 shrink-0">
              <CheckCircle2 className="h-3.5 w-3.5" />
              Active
            </Badge>
          </div>
        </CardHeader>
      </Card>

      {/* Data Management */}
      <Card className="shadow-soft">
        <CardHeader>
          <CardTitle className="text-base">Local Data Management</CardTitle>
          <CardDescription>
            Export your saved field analyses or clear browser storage
          </CardDescription>
        </CardHeader>
        <CardContent className="flex flex-wrap gap-3">
          <Button variant="outline" onClick={handleExportData} className="gap-2">
            <Download className="h-4 w-4" />
            Export Predictions (JSON)
          </Button>
          <Button
            variant="outline"
            onClick={handleClearData}
            className="gap-2 text-destructive hover:text-destructive hover:bg-destructive/10 border-destructive/30"
          >
            <Trash2 className="h-4 w-4" />
            Clear Saved Predictions
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
