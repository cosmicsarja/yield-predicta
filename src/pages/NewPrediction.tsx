import { Sparkles } from "lucide-react";
import { PredictionForm } from "@/components/PredictionForm";

const NewPrediction = () => {
  return (
    <div className="container mx-auto p-4 sm:p-6 max-w-4xl space-y-6">
      <div>
        <h1 className="text-2xl sm:text-3xl font-bold flex items-center gap-2.5">
          <Sparkles className="h-7 w-7 text-primary" />
          New Prediction
        </h1>
        <p className="text-sm text-muted-foreground mt-1">
          Generate a complete crop recommendation, expected yield forecast, and tailored fertilizer plan in one step
        </p>
      </div>

      <PredictionForm submitLabel="Generate Predictions" />
    </div>
  );
};

export default NewPrediction;
