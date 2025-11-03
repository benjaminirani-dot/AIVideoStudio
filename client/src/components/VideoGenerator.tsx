import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Sparkles, Wand2 } from "lucide-react";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";

interface VideoGeneratorProps {
  onGenerate: (topic: string, script: string) => void;
  isGenerating: boolean;
}

export default function VideoGenerator({
  onGenerate,
  isGenerating,
}: VideoGeneratorProps) {
  const [topic, setTopic] = useState("");
  const [script, setScript] = useState("");
  const [isGeneratingScript, setIsGeneratingScript] = useState(false);
  const { toast } = useToast();

  const handleGenerateScript = async () => {
    if (!topic) return;
    
    try {
      setIsGeneratingScript(true);
      
      const response = await apiRequest("POST", "/api/generate-script", {
        topic,
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.message || "Failed to generate script");
      }

      const data = await response.json();
      setScript(data.script);
      
      toast({
        title: "Script Generated!",
        description: "Your AI-generated script is ready. Review and edit as needed.",
      });
    } catch (error: any) {
      toast({
        title: "Script Generation Failed",
        description: error.message || "Failed to generate script. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsGeneratingScript(false);
    }
  };

  const handleGenerate = () => {
    if (topic && script) {
      onGenerate(topic, script);
    }
  };

  const charCount = script.length;

  return (
    <Card className="p-8">
      <div className="space-y-6">
        <div>
          <h2 className="text-2xl font-semibold mb-2">Create Your Video</h2>
          <p className="text-sm text-muted-foreground">
            Enter a topic or write your own script to generate a video
          </p>
        </div>

        <div className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="topic" className="text-sm font-medium">
              Video Topic
            </Label>
            <div className="flex gap-2">
              <Input
                id="topic"
                placeholder="e.g., Climate Change Solutions, AI in Healthcare..."
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                className="flex-1 text-xl"
                data-testid="input-topic"
                disabled={isGenerating}
              />
              <Button
                onClick={handleGenerateScript}
                disabled={!topic || isGeneratingScript || isGenerating}
                variant="secondary"
                data-testid="button-generate-script"
              >
                {isGeneratingScript ? (
                  <>
                    <Sparkles className="w-4 h-4 mr-2 animate-pulse" />
                    Generating...
                  </>
                ) : (
                  <>
                    <Wand2 className="w-4 h-4 mr-2" />
                    Generate Script
                  </>
                )}
              </Button>
            </div>
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <Label htmlFor="script" className="text-sm font-medium">
                Video Script
              </Label>
              <span className="text-xs text-muted-foreground">
                {charCount} characters
              </span>
            </div>
            <Textarea
              id="script"
              placeholder="Enter or generate a script for your video..."
              value={script}
              onChange={(e) => setScript(e.target.value)}
              className="min-h-48 resize-none text-base"
              data-testid="input-script"
              disabled={isGenerating}
            />
          </div>

          <Button
            onClick={handleGenerate}
            disabled={!topic || !script || isGenerating}
            className="w-full md:w-auto px-8 py-6 text-lg font-semibold"
            data-testid="button-generate-video"
          >
            {isGenerating ? (
              <>
                <Sparkles className="w-5 h-5 mr-2 animate-pulse" />
                Generating Video...
              </>
            ) : (
              <>
                <Sparkles className="w-5 h-5 mr-2" />
                Generate Video
              </>
            )}
          </Button>
        </div>
      </div>
    </Card>
  );
}
