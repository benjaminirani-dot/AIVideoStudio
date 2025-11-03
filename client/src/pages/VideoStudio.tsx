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

type Step = "script" | "generate" | "download";

export default function VideoStudio() {
  const [currentStep, setCurrentStep] = useState<Step>("script");
  const [isGenerating, setIsGenerating] = useState(false);
  const [progress, setProgress] = useState(0);
  const [generatedVideo, setGeneratedVideo] = useState<any>(null);
  const [settings, setSettings] = useState({
    music: "upbeat",
    subtitles: true,
    style: "modern",
  });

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

  const handleGenerate = (topic: string, script: string) => {
    setIsGenerating(true);
    setCurrentStep("generate");
    setProgress(0);

    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setIsGenerating(false);
          setCurrentStep("download");
          setGeneratedVideo({
            id: Date.now().toString(),
            title: topic,
            videoUrl:
              "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4",
            duration: "2:45",
            fileSize: "12.3 MB",
            resolution: "1920x1080",
          });
          return 100;
        }
        return prev + 5;
      });
    }, 200);
  };

  const handleDownload = () => {
    console.log("Download video:", generatedVideo);
    alert("Video download started!");
  };

  const handleRegenerate = () => {
    setCurrentStep("script");
    setGeneratedVideo(null);
  };

  const handleNewVideo = () => {
    setCurrentStep("script");
    setGeneratedVideo(null);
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
                My Videos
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
                        status={
                          progress < 30
                            ? "Generating script"
                            : progress < 60
                            ? "Creating video scenes"
                            : progress < 85
                            ? "Adding background music"
                            : "Generating subtitles"
                        }
                        estimatedTime={
                          progress < 50 ? "1 minute" : "30 seconds"
                        }
                      />
                    </div>
                  )}

                  {currentStep === "download" && generatedVideo && (
                    <VideoPlayer
                      {...generatedVideo}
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
                videos={[]}
                onPlayVideo={(id) => console.log("Play video:", id)}
              />
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  );
}
