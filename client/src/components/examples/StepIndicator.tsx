import StepIndicator from "../StepIndicator";

export default function StepIndicatorExample() {
  const steps = [
    { id: 1, label: "Script", status: "completed" as const },
    { id: 2, label: "Generate", status: "active" as const },
    { id: 3, label: "Download", status: "inactive" as const },
  ];

  return <StepIndicator steps={steps} />;
}
