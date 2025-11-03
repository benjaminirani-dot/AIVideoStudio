import VideoPlayer from "../VideoPlayer";

export default function VideoPlayerExample() {
  return (
    <VideoPlayer
      videoUrl="https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4"
      title="Sample Video"
      duration="2:45"
      fileSize="12.3 MB"
      resolution="1920x1080"
      onDownload={() => console.log("Download clicked")}
      onRegenerate={() => console.log("Regenerate clicked")}
    />
  );
}
