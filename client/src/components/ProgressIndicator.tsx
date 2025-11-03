import { Progress } from "@/components/ui/progress";
import { Loader2 } from "lucide-react";

interface ProgressIndicatorProps {
  progress: number;
  status: string;
  estimatedTime?: string;
}

export default function ProgressIndicator({
  progress,
  status,
  estimatedTime,
}: ProgressIndicatorProps) {
  return (
    <div className="w-full space-y-4" data-testid="progress-indicator">
      <div className="flex items-center gap-3">
        <Loader2 className="w-5 h-5 animate-spin text-primary" />
        <div className="flex-1">
          <div className="flex items-center justify-between mb-2">
            <p className="text-sm font-medium text-foreground">
              {status}
              <span className="animate-pulse">...</span>
            </p>
            <span className="text-xs font-mono text-muted-foreground">
              {progress}%
            </span>
          </div>
          <Progress value={progress} className="h-2" data-testid="progress-bar" />
        </div>
      </div>
      {estimatedTime && (
        <p className="text-xs text-muted-foreground text-center">
          Estimated time: {estimatedTime}
        </p>
      )}
    </div>
  );
}
