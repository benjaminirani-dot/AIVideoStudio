import VideoCard from "../VideoCard";

export default function VideoCardExample() {
  return (
    <VideoCard
      id="1"
      title="How to Build a Successful Startup"
      thumbnail="https://images.unsplash.com/photo-1551434678-e076c223a692?w=400&h=300&fit=crop"
      duration="2:45"
      fileSize="12.3 MB"
      createdAt="2 hours ago"
      onPlay={() => console.log("Play video clicked")}
    />
  );
}
