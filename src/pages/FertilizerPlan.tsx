import { Beaker } from "lucide-react";
import { useTranslation } from "react-i18next";
import { PredictionForm } from "@/components/PredictionForm";

export default function FertilizerPlan() {
  const { t } = useTranslation();

  return (
    <div className="container mx-auto p-4 sm:p-6 max-w-4xl space-y-6">
      <div>
        <h1 className="text-2xl sm:text-3xl font-bold flex items-center gap-2.5">
          <Beaker className="h-7 w-7 text-primary" />
          {t("nav.fertilizerPlan")}
        </h1>
        <p className="text-sm text-muted-foreground mt-1">
          Receive targeted NPK dosage and pH correction guidance to close soil nutrient gaps efficiently
        </p>
      </div>

      <PredictionForm
        submitLabel="Generate Fertilizer Plan"
        defaultSample={{
          nitrogen: "48",
          phosphorus: "32",
          potassium: "38",
          ph_level: "5.7",
          temperature: "25",
          rainfall: "130",
          soil_moisture: "50",
          previous_crop: "Maize",
        }}
      />
    </div>
  );
}
