import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Video, Plus } from "lucide-react";
import ThemeToggle from "@/components/ThemeToggle";
import VideoGenerator from "@/components/VideoGenerator";
import VideoPlayer from "@/components/VideoPlayer";
import VideoLibrary from "@/components/VideoLibrary";
import StepIndicator from "@/components/StepIndicator";
import ProgressIndicator from "@/components/ProgressIndicator";
import SettingsPanel from "@/components/SettingsPanel";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useQuery } from "@tanstack/react-query";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";

type Step = "script" | "generate" | "download";

interface GeneratedVideo {
  id: string;
  title: string;
  videoPath: string;
  thumbnailPath: string | null;
  duration: number;
  fileSize: number;
  script: string;
  createdAt: string;
}

export default function VideoStudio() {
  const [currentStep, setCurrentStep] = useState<Step>("script");
  const [isGenerating, setIsGenerating] = useState(false);
  const [progress, setProgress] = useState(0);
  const [progressStatus, setProgressStatus] = useState("");
  const [generatedVideo, setGeneratedVideo] = useState<GeneratedVideo | null>(null);
  const [settings, setSettings] = useState({
    music: "upbeat",
    subtitles: true,
    style: "modern",
  });
  const { toast } = useToast();

  // Fetch videos library
  const { data: videosData } = useQuery<{ videos: GeneratedVideo[] }>({
    queryKey: ["/api/videos"],
  });

  const videos = videosData?.videos || [];

  const steps: Array<{
    id: number;
    label: string;
    status: "completed" | "active" | "inactive";
  }> = [
    {
      id: 1,
      label: "Script",
      status:
        currentStep === "script"
          ? "active"
          : currentStep === "generate" || currentStep === "download"
          ? "completed"
          : "inactive",
    },
    {
      id: 2,
      label: "Generate",
      status:
        currentStep === "generate"
          ? "active"
          : currentStep === "download"
          ? "completed"
          : "inactive",
    },
    {
      id: 3,
      label: "Download",
      status: currentStep === "download" ? "active" : "inactive",
    },
  ];

  const handleGenerate = async (topic: string, script: string) => {
    let progressInterval: NodeJS.Timeout | null = null;
    
    try {
      setIsGenerating(true);
      setCurrentStep("generate");
      setProgress(0);
      setProgressStatus("Preparing video generation");

      // Simulate progress updates
      progressInterval = setInterval(() => {
        setProgress((prev) => {
          if (prev >= 95) return prev;
          return prev + 1;
        });
      }, 300);

      // Update progress messages
      setTimeout(() => setProgressStatus("Generating script"), 500);
      setTimeout(() => setProgressStatus("Creating video scenes"), 3000);
      setTimeout(() => setProgressStatus("Adding background music"), 6000);
      setTimeout(() => setProgressStatus("Generating subtitles"), 9000);

      // Make API call
      const response = await apiRequest("POST", "/api/generate-video", {
        topic,
        script,
        settings,
      });

      if (progressInterval) {
        clearInterval(progressInterval);
        progressInterval = null;
      }

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.message || "Failed to generate video");
      }

      const data = await response.json();
      setProgress(100);
      setProgressStatus("Video generated successfully!");

      setTimeout(() => {
        setIsGenerating(false);
        setCurrentStep("download");
        setGeneratedVideo(data.video);
        queryClient.invalidateQueries({ queryKey: ["/api/videos"] });
        
        toast({
          title: "Video Generated!",
          description: "Your video is ready to preview and download.",
        });
      }, 500);
    } catch (error: any) {
      // Clean up interval in error path
      if (progressInterval) {
        clearInterval(progressInterval);
        progressInterval = null;
      }
      
      setIsGenerating(false);
      setCurrentStep("script");
      toast({
        title: "Generation Failed",
        description: error.message || "Failed to generate video. Please try again.",
        variant: "destructive",
      });
    }
  };

  const handleDownload = () => {
    if (generatedVideo) {
      const link = document.createElement("a");
      link.href = generatedVideo.videoPath;
      link.download = `${generatedVideo.title.replace(/[^a-z0-9]/gi, "_")}.mp4`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      
      toast({
        title: "Download Started",
        description: "Your video is being downloaded.",
      });
    }
  };

  const handleRegenerate = () => {
    setCurrentStep("script");
    setGeneratedVideo(null);
  };

  const handleNewVideo = () => {
    setCurrentStep("script");
    setGeneratedVideo(null);
  };

  const handlePlayVideo = (id: string) => {
    const video = videos.find((v: any) => v.id === id);
    if (video) {
      setGeneratedVideo(video);
      setCurrentStep("download");
    }
  };

  const formatFileSize = (bytes: number): string => {
    const mb = bytes / (1024 * 1024);
    return `${mb.toFixed(1)} MB`;
  };

  const formatDuration = (seconds: number): string => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, "0")}`;
  };

  return (
    <div className="min-h-screen bg-background">
      <nav className="fixed top-0 left-0 right-0 z-50 border-b bg-background/80 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Video className="w-6 h-6 text-primary" />
            <span className="text-lg font-semibold">AI Video Studio</span>
          </div>
          <div className="flex items-center gap-4">
            <Button
              variant="secondary"
              onClick={handleNewVideo}
              data-testid="button-new-video"
            >
              <Plus className="w-4 h-4 mr-2" />
              New Video
            </Button>
            <ThemeToggle />
          </div>
        </div>
      </nav>

      <div className="pt-24 pb-12 px-6">
        <div className="max-w-7xl mx-auto space-y-8">
          <div className="mb-8">
            <StepIndicator steps={steps} />
          </div>

          <Tabs defaultValue="create" className="w-full">
            <TabsList className="mb-6">
              <TabsTrigger value="create" data-testid="tab-create">
                Create Video
              </TabsTrigger>
              <TabsTrigger value="library" data-testid="tab-library">
                My Videos ({videos.length})
              </TabsTrigger>
            </TabsList>

            <TabsContent value="create" className="space-y-8">
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2 space-y-6">
                  {currentStep === "script" && (
                    <VideoGenerator
                      onGenerate={handleGenerate}
                      isGenerating={isGenerating}
                    />
                  )}

                  {currentStep === "generate" && (
                    <div className="bg-card border border-card-border rounded-lg p-12">
                      <ProgressIndicator
                        progress={progress}
                        status={progressStatus}
                        estimatedTime={
                          progress < 50 ? "1-2 minutes" : "30 seconds"
                        }
                      />
                    </div>
                  )}

                  {currentStep === "download" && generatedVideo && (
                    <VideoPlayer
                      videoUrl={generatedVideo.videoPath}
                      title={generatedVideo.title}
                      duration={formatDuration(generatedVideo.duration)}
                      fileSize={formatFileSize(generatedVideo.fileSize)}
                      resolution="1920x1080"
                      onDownload={handleDownload}
                      onRegenerate={handleRegenerate}
                    />
                  )}
                </div>

                <div className="lg:col-span-1">
                  <SettingsPanel
                    settings={settings}
                    onSettingsChange={setSettings}
                  />
                </div>
              </div>
            </TabsContent>

            <TabsContent value="library">
              <VideoLibrary
                videos={videos.map((v: any) => ({
                  id: v.id,
                  title: v.title,
                  thumbnail: v.thumbnailPath || "https://images.unsplash.com/photo-1478720568477-152d9b164e26?w=400&h=300&fit=crop",
                  duration: formatDuration(v.duration),
                  fileSize: formatFileSize(v.fileSize),
                  createdAt: new Date(v.createdAt).toLocaleDateString(),
                }))}
                onPlayVideo={handlePlayVideo}
              />
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  );
}
