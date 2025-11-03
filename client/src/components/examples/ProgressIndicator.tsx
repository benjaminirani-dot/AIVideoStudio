import ProgressIndicator from "../ProgressIndicator";

export default function ProgressIndicatorExample() {
  return (
    <ProgressIndicator
      progress={65}
      status="Adding background music"
      estimatedTime="30 seconds"
    />
  );
}
