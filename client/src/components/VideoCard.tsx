import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Play, Clock, HardDrive } from "lucide-react";
import { Button } from "@/components/ui/button";

interface VideoCardProps {
  id: string;
  title: string;
  thumbnail: string;
  duration: string;
  fileSize: string;
  createdAt: string;
  onPlay: () => void;
}

export default function VideoCard({
  id,
  title,
  thumbnail,
  duration,
  fileSize,
  createdAt,
  onPlay,
}: VideoCardProps) {
  return (
    <Card
      className="overflow-hidden hover-elevate active-elevate-2 cursor-pointer transition-transform"
      onClick={onPlay}
      data-testid={`video-card-${id}`}
    >
      <div className="relative aspect-video bg-muted overflow-hidden">
        <img
          src={thumbnail}
          alt={title}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/0 hover:bg-black/20 transition-colors flex items-center justify-center">
          <Button
            size="icon"
            variant="secondary"
            className="w-14 h-14 rounded-full opacity-0 hover:opacity-100 transition-opacity backdrop-blur-sm"
            data-testid={`button-play-${id}`}
          >
            <Play className="w-6 h-6 fill-current" />
          </Button>
        </div>
        <Badge
          variant="secondary"
          className="absolute top-2 right-2 backdrop-blur-sm bg-background/80"
        >
          <Clock className="w-3 h-3 mr-1" />
          {duration}
        </Badge>
      </div>
      <div className="p-4 space-y-3">
        <h3 className="font-medium text-base truncate" data-testid={`text-title-${id}`}>
          {title}
        </h3>
        <div className="flex items-center justify-between text-xs text-muted-foreground">
          <span>{createdAt}</span>
          <div className="flex items-center gap-1">
            <HardDrive className="w-3 h-3" />
            <span>{fileSize}</span>
          </div>
        </div>
      </div>
    </Card>
  );
}
