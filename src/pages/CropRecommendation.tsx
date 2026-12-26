import { Sprout } from "lucide-react";
import { useTranslation } from "react-i18next";
import { PredictionForm } from "@/components/PredictionForm";

export default function CropRecommendation() {
  const { t } = useTranslation();

  return (
    <div className="container mx-auto p-4 sm:p-6 max-w-4xl space-y-6">
      <div>
        <h1 className="text-2xl sm:text-3xl font-bold flex items-center gap-2.5">
          <Sprout className="h-7 w-7 text-primary" />
          {t("nav.cropRecommendation")}
        </h1>
        <p className="text-sm text-muted-foreground mt-1">
          Identify the most suitable crop for your soil nutrients, pH balance, and local climate conditions
        </p>
      </div>

      <PredictionForm
        submitLabel="Get Crop Recommendation"
        defaultSample={{
          nitrogen: "92",
          phosphorus: "48",
          potassium: "44",
          ph_level: "6.4",
          temperature: "27",
          rainfall: "210",
          soil_moisture: "65",
          previous_crop: "Pulses",
        }}
      />
    </div>
  );
}
