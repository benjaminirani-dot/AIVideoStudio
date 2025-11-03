import VideoLibrary from "../VideoLibrary";

export default function VideoLibraryExample() {
  const videos = [
    {
      id: "1",
      title: "How to Build a Successful Startup",
      thumbnail: "https://images.unsplash.com/photo-1551434678-e076c223a692?w=400&h=300&fit=crop",
      duration: "2:45",
      fileSize: "12.3 MB",
      createdAt: "2 hours ago",
    },
    {
      id: "2",
      title: "AI in Healthcare: The Future",
      thumbnail: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=400&h=300&fit=crop",
      duration: "3:20",
      fileSize: "15.1 MB",
      createdAt: "5 hours ago",
    },
    {
      id: "3",
      title: "Climate Change Solutions",
      thumbnail: "https://images.unsplash.com/photo-1611273426858-450d8e3c9fce?w=400&h=300&fit=crop",
      duration: "1:58",
      fileSize: "9.7 MB",
      createdAt: "1 day ago",
    },
  ];

  return (
    <VideoLibrary
      videos={videos}
      onPlayVideo={(id) => console.log("Play video:", id)}
    />
  );
}
