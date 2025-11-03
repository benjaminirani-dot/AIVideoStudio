import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Sparkles, Video, Download, Zap, Music, Subtitles } from "lucide-react";
import ThemeToggle from "@/components/ThemeToggle";
import { useLocation } from "wouter";
import heroImage from "@assets/generated_images/Hero_background_workspace_c779581c.png";
import scriptIcon from "@assets/generated_images/Script_generation_illustration_c0341b15.png";
import videoIcon from "@assets/generated_images/Video_assembly_illustration_b3b3bb06.png";
import downloadIcon from "@assets/generated_images/Download_complete_illustration_fa48884d.png";

export default function Home() {
  const [, setLocation] = useLocation();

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
              variant="ghost"
              onClick={() => setLocation("/app")}
              data-testid="button-get-started"
            >
              Get Started
            </Button>
            <ThemeToggle />
          </div>
        </div>
      </nav>

      <section className="relative pt-32 pb-24 px-6 overflow-hidden">
        <div
          className="absolute inset-0 z-0"
          style={{
            backgroundImage: `linear-gradient(to bottom, rgba(0,0,0,0.7), rgba(0,0,0,0.8)), url(${heroImage})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        />
        <div className="relative z-10 max-w-4xl mx-auto text-center">
          <Badge variant="secondary" className="mb-6 backdrop-blur-sm bg-background/20 border-primary/20">
            <Sparkles className="w-3 h-3 mr-1" />
            Unlimited AI-Powered Video Generation
          </Badge>
          <h1 className="text-4xl md:text-6xl font-bold mb-6 text-white tracking-tight">
            Create Professional Videos
            <br />
            <span className="text-primary">in Seconds with AI</span>
          </h1>
          <p className="text-lg md:text-xl text-white/90 mb-8 max-w-2xl mx-auto leading-relaxed">
            Generate unlimited videos with AI-powered scripts, automatic music,
            and subtitles. No limits, no restrictions.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Button
              size="lg"
              className="px-8 py-6 text-lg"
              onClick={() => setLocation("/app")}
              data-testid="button-start-creating"
            >
              <Sparkles className="w-5 h-5 mr-2" />
              Start Creating Free
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="px-8 py-6 text-lg backdrop-blur-sm bg-background/10 border-white/20 text-white hover:bg-background/20"
              onClick={() => setLocation("/app")}
              data-testid="button-view-examples"
            >
              View Examples
            </Button>
          </div>
        </div>
      </section>

      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-semibold mb-4">
              How It Works
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Create professional videos in three simple steps
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div className="text-center space-y-4">
              <div className="w-32 h-32 mx-auto mb-4">
                <img
                  src={scriptIcon}
                  alt="Generate Script"
                  className="w-full h-full object-contain"
                />
              </div>
              <div className="w-10 h-10 rounded-full bg-primary text-primary-foreground flex items-center justify-center mx-auto font-semibold text-lg">
                1
              </div>
              <h3 className="text-xl font-semibold">Generate Script</h3>
              <p className="text-muted-foreground">
                Enter a topic and let AI create a compelling script for your
                video instantly
              </p>
            </div>

            <div className="text-center space-y-4">
              <div className="w-32 h-32 mx-auto mb-4">
                <img
                  src={videoIcon}
                  alt="Create Video"
                  className="w-full h-full object-contain"
                />
              </div>
              <div className="w-10 h-10 rounded-full bg-primary text-primary-foreground flex items-center justify-center mx-auto font-semibold text-lg">
                2
              </div>
              <h3 className="text-xl font-semibold">AI Creates Video</h3>
              <p className="text-muted-foreground">
                Our AI assembles your video with animations, music, and
                subtitles automatically
              </p>
            </div>

            <div className="text-center space-y-4">
              <div className="w-32 h-32 mx-auto mb-4">
                <img
                  src={downloadIcon}
                  alt="Download"
                  className="w-full h-full object-contain"
                />
              </div>
              <div className="w-10 h-10 rounded-full bg-primary text-primary-foreground flex items-center justify-center mx-auto font-semibold text-lg">
                3
              </div>
              <h3 className="text-xl font-semibold">Download & Share</h3>
              <p className="text-muted-foreground">
                Preview, edit, and download your video in high quality ready to
                share
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 px-6 bg-muted/50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-semibold mb-4">
              Powerful Features
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Everything you need to create professional videos
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: Sparkles,
                title: "AI Script Generation",
                description:
                  "Generate engaging scripts from any topic with advanced AI",
              },
              {
                icon: Video,
                title: "Automated Video Assembly",
                description:
                  "AI combines text, animations, and visuals into professional videos",
              },
              {
                icon: Music,
                title: "Background Music",
                description:
                  "Automatically add royalty-free music that matches your video's mood",
              },
              {
                icon: Subtitles,
                title: "Auto Subtitles",
                description:
                  "Generate accurate subtitles synced perfectly with your content",
              },
              {
                icon: Zap,
                title: "Unlimited Generation",
                description:
                  "Create as many videos as you want with no restrictions",
              },
              {
                icon: Download,
                title: "Instant Download",
                description:
                  "Preview and download your videos immediately in high quality",
              },
            ].map((feature, index) => (
              <div key={index} className="p-6 rounded-lg bg-card border border-card-border space-y-3">
                <feature.icon className="w-10 h-10 text-primary" />
                <h3 className="text-lg font-semibold">{feature.title}</h3>
                <p className="text-sm text-muted-foreground">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 px-6">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          <h2 className="text-3xl md:text-4xl font-semibold">
            Ready to Create Amazing Videos?
          </h2>
          <p className="text-lg text-muted-foreground">
            Start generating professional AI-powered videos today. No credit card
            required.
          </p>
          <Button
            size="lg"
            className="px-8 py-6 text-lg"
            onClick={() => setLocation("/app")}
            data-testid="button-start-now"
          >
            <Sparkles className="w-5 h-5 mr-2" />
            Start Creating Now
          </Button>
        </div>
      </section>

      <footer className="border-t py-8 px-6">
        <div className="max-w-7xl mx-auto text-center text-sm text-muted-foreground">
          <p>&copy; 2024 AI Video Studio. Create unlimited AI-powered videos.</p>
        </div>
      </footer>
    </div>
  );
}
