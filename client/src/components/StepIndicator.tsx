import { Check } from "lucide-react";

interface Step {
  id: number;
  label: string;
  status: "completed" | "active" | "inactive";
}

interface StepIndicatorProps {
  steps: Step[];
}

export default function StepIndicator({ steps }: StepIndicatorProps) {
  return (
    <div className="w-full max-w-2xl mx-auto">
      <div className="flex items-center justify-between">
        {steps.map((step, index) => (
          <div key={step.id} className="flex items-center flex-1">
            <div className="flex flex-col items-center gap-2 relative">
              <div
                className={`w-10 h-10 rounded-full flex items-center justify-center border-2 transition-all ${
                  step.status === "completed"
                    ? "bg-primary border-primary text-primary-foreground"
                    : step.status === "active"
                    ? "border-primary text-primary bg-background"
                    : "border-border text-muted-foreground bg-background"
                }`}
                data-testid={`step-indicator-${step.id}`}
              >
                {step.status === "completed" ? (
                  <Check className="w-5 h-5" />
                ) : (
                  <span className="font-semibold">{step.id}</span>
                )}
              </div>
              <span
                className={`text-xs font-medium whitespace-nowrap ${
                  step.status === "active"
                    ? "text-foreground"
                    : "text-muted-foreground"
                }`}
              >
                {step.label}
              </span>
            </div>
            {index < steps.length - 1 && (
              <div className="flex-1 h-0.5 mx-4 bg-border relative top-[-1rem]">
                <div
                  className={`h-full transition-all ${
                    step.status === "completed" ? "bg-primary" : "bg-transparent"
                  }`}
                />
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
