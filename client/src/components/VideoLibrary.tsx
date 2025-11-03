import VideoCard from "./VideoCard";

interface Video {
  id: string;
  title: string;
  thumbnail: string;
  duration: string;
  fileSize: string;
  createdAt: string;
}

interface VideoLibraryProps {
  videos: Video[];
  onPlayVideo: (id: string) => void;
}

export default function VideoLibrary({ videos, onPlayVideo }: VideoLibraryProps) {
  if (videos.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-24 px-6">
        <div className="max-w-xs mb-6">
          <img
            src="https://images.unsplash.com/photo-1478720568477-152d9b164e26?w=400&h=400&fit=crop"
            alt="No videos"
            className="w-full h-auto opacity-60"
          />
        </div>
        <h3 className="text-xl font-semibold mb-2">No videos yet</h3>
        <p className="text-sm text-muted-foreground text-center max-w-md">
          Start creating amazing AI-powered videos by generating your first script
          above!
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {videos.map((video) => (
        <VideoCard
          key={video.id}
          {...video}
          onPlay={() => onPlayVideo(video.id)}
        />
      ))}
    </div>
  );
}
