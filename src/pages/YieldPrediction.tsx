import { BarChart3 } from "lucide-react";
import { useTranslation } from "react-i18next";
import { PredictionForm } from "@/components/PredictionForm";

export default function YieldPrediction() {
  const { t } = useTranslation();

  return (
    <div className="container mx-auto p-4 sm:p-6 max-w-4xl space-y-6">
      <div>
        <h1 className="text-2xl sm:text-3xl font-bold flex items-center gap-2.5">
          <BarChart3 className="h-7 w-7 text-primary" />
          {t("nav.yieldPrediction")}
        </h1>
        <p className="text-sm text-muted-foreground mt-1">
          Estimate expected harvest output (kg/ha) based on soil fertility, temperature, rainfall, and moisture
        </p>
      </div>

      <PredictionForm
        submitLabel="Predict Expected Yield"
        defaultSample={{
          nitrogen: "75",
          phosphorus: "52",
          potassium: "48",
          ph_level: "6.6",
          temperature: "24",
          rainfall: "145",
          soil_moisture: "58",
          previous_crop: "Wheat",
        }}
      />
    </div>
  );
}
