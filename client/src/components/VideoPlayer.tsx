import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Download, RefreshCw, Clock, HardDrive, Monitor } from "lucide-react";

interface VideoPlayerProps {
  videoUrl: string;
  title: string;
  duration: string;
  fileSize: string;
  resolution: string;
  onDownload: () => void;
  onRegenerate: () => void;
}

export default function VideoPlayer({
  videoUrl,
  title,
  duration,
  fileSize,
  resolution,
  onDownload,
  onRegenerate,
}: VideoPlayerProps) {
  return (
    <div className="space-y-6">
      <Card className="overflow-hidden">
        <div className="aspect-video bg-black relative">
          <video
            src={videoUrl}
            controls
            className="w-full h-full"
            data-testid="video-player"
          >
            Your browser does not support the video tag.
          </video>
        </div>
      </Card>

      <div className="flex flex-wrap gap-3">
        <Badge variant="secondary" className="px-3 py-1">
          <Clock className="w-3 h-3 mr-1" />
          {duration}
        </Badge>
        <Badge variant="secondary" className="px-3 py-1">
          <HardDrive className="w-3 h-3 mr-1" />
          {fileSize}
        </Badge>
        <Badge variant="secondary" className="px-3 py-1">
          <Monitor className="w-3 h-3 mr-1" />
          {resolution}
        </Badge>
      </div>

      <div className="flex flex-wrap gap-3">
        <Button
          onClick={onDownload}
          className="px-6"
          data-testid="button-download"
        >
          <Download className="w-4 h-4 mr-2" />
          Download Video
        </Button>
        <Button
          onClick={onRegenerate}
          variant="secondary"
          className="px-6"
          data-testid="button-regenerate"
        >
          <RefreshCw className="w-4 h-4 mr-2" />
          Regenerate
        </Button>
      </div>
    </div>
  );
}
