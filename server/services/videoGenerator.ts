import ffmpeg from "fluent-ffmpeg";
import { createCanvas } from "canvas";
import { promises as fs } from "fs";
import path from "path";
import { randomUUID } from "crypto";

const TEMP_DIR = path.join(process.cwd(), "temp_videos");
const PUBLIC_DIR = path.join(process.cwd(), "public", "videos");
const MUSIC_DIR = path.join(process.cwd(), "server", "assets", "music");

// Ensure directories exist
async function ensureDirectories() {
  await fs.mkdir(TEMP_DIR, { recursive: true });
  await fs.mkdir(PUBLIC_DIR, { recursive: true });
  await fs.mkdir(MUSIC_DIR, { recursive: true });
}

// Initialize on module load
ensureDirectories();

interface VideoSettings {
  music: string;
  subtitles: boolean;
  style: string;
}

export interface VideoGenerationResult {
  videoPath: string;
  thumbnailPath: string | null;
  duration: number;
  fileSize: number;
}

// Music URLs mapped to style
const MUSIC_URLS: Record<string, string> = {
  upbeat: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
  calm: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3",
  corporate: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3",
  cinematic: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3",
};

// Generate frames with text overlays
async function generateTextFrames(
  script: string,
  style: string,
  addSubtitles: boolean
): Promise<{ frames: string[], subtitleText: string[] }> {
  const framePaths: string[] = [];
  const subtitleTexts: string[] = [];
  const sentences = script.split(/[.!?]+/).filter((s) => s.trim().length > 0);
  
  // Color schemes based on style
  const styles: Record<string, { bg: string; text: string; accent: string }> = {
    modern: { bg: "#1a1a2e", text: "#ffffff", accent: "#7c3aed" },
    dynamic: { bg: "#0f0f1e", text: "#ffffff", accent: "#ec4899" },
    professional: { bg: "#1e293b", text: "#f1f5f9", accent: "#3b82f6" },
    creative: { bg: "#1a1a2e", text: "#ffffff", accent: "#06b6d4" },
  };

  const colorScheme = styles[style] || styles.modern;
  
  for (let i = 0; i < sentences.length; i++) {
    const canvas = createCanvas(1920, 1080);
    const ctx = canvas.getContext("2d");
    
    // Background
    ctx.fillStyle = colorScheme.bg;
    ctx.fillRect(0, 0, 1920, 1080);
    
    // Accent gradient
    const gradient = ctx.createLinearGradient(0, 0, 1920, 1080);
    gradient.addColorStop(0, colorScheme.accent + "40");
    gradient.addColorStop(1, colorScheme.accent + "00");
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, 1920, 1080);
    
    // Text
    const text = sentences[i].trim();
    subtitleTexts.push(text);
    
    ctx.fillStyle = colorScheme.text;
    ctx.font = "bold 64px sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    
    // Word wrap
    const words = text.split(" ");
    const lines: string[] = [];
    let currentLine = "";
    
    for (const word of words) {
      const testLine = currentLine + (currentLine ? " " : "") + word;
      const metrics = ctx.measureText(testLine);
      if (metrics.width > 1600 && currentLine) {
        lines.push(currentLine);
        currentLine = word;
      } else {
        currentLine = testLine;
      }
    }
    if (currentLine) lines.push(currentLine);
    
    // Draw lines
    const lineHeight = 80;
    const startY = 540 - ((lines.length - 1) * lineHeight) / 2;
    lines.forEach((line, idx) => {
      ctx.fillText(line, 960, startY + idx * lineHeight);
    });
    
    // Add subtitle overlay if enabled
    if (addSubtitles) {
      ctx.fillStyle = "rgba(0, 0, 0, 0.7)";
      ctx.fillRect(0, 920, 1920, 160);
      ctx.fillStyle = "#ffffff";
      ctx.font = "bold 42px sans-serif";
      
      // Wrap subtitle text
      const subWords = text.split(" ");
      const subLines: string[] = [];
      let subLine = "";
      
      for (const word of subWords) {
        const testLine = subLine + (subLine ? " " : "") + word;
        const metrics = ctx.measureText(testLine);
        if (metrics.width > 1800 && subLine) {
          subLines.push(subLine);
          subLine = word;
        } else {
          subLine = testLine;
        }
      }
      if (subLine) subLines.push(subLine);
      
      // Draw subtitle lines
      const subLineHeight = 50;
      const subStartY = 960 + (160 - subLines.length * subLineHeight) / 2;
      subLines.forEach((line, idx) => {
        ctx.fillText(line, 960, subStartY + idx * subLineHeight);
      });
    }
    
    // Save frame
    const framePath = path.join(TEMP_DIR, `frame_${i}_${randomUUID()}.png`);
    const buffer = canvas.toBuffer("image/png");
    await fs.writeFile(framePath, buffer);
    framePaths.push(framePath);
  }
  
  return { frames: framePaths, subtitleText: subtitleTexts };
}

// Generate thumbnail from first frame (before cleanup)
async function generateThumbnail(firstFramePath: string): Promise<string> {
  const thumbnailPath = path.join(PUBLIC_DIR, `thumb_${randomUUID()}.jpg`);
  
  return new Promise((resolve, reject) => {
    ffmpeg(firstFramePath)
      .outputOptions(["-vf scale=640:360"])
      .output(thumbnailPath)
      .on("end", () => resolve(`/videos/${path.basename(thumbnailPath)}`))
      .on("error", reject)
      .run();
  });
}

// Download music file if needed
async function downloadMusic(musicType: string): Promise<string | null> {
  if (musicType === "none") return null;
  
  const url = MUSIC_URLS[musicType];
  if (!url) return null;
  
  const musicPath = path.join(MUSIC_DIR, `${musicType}.mp3`);
  
  // Check if already downloaded
  try {
    await fs.access(musicPath);
    return musicPath;
  } catch {
    // Download if not exists
    try {
      const response = await fetch(url);
      if (!response.ok) return null;
      
      const buffer = await response.arrayBuffer();
      await fs.writeFile(musicPath, Buffer.from(buffer));
      return musicPath;
    } catch (error) {
      console.error("Failed to download music:", error);
      return null;
    }
  }
}

// Create video from frames
export async function generateVideo(
  script: string,
  settings: VideoSettings
): Promise<VideoGenerationResult> {
  const videoId = randomUUID();
  const videoPath = path.join(PUBLIC_DIR, `video_${videoId}.mp4`);
  
  // Generate text frames with subtitles if enabled
  const { frames: framePaths, subtitleText } = await generateTextFrames(
    script,
    settings.style,
    settings.subtitles
  );
  
  if (framePaths.length === 0) {
    throw new Error("Failed to generate video frames");
  }

  // Generate thumbnail BEFORE cleaning up frames
  const thumbnailPath = await generateThumbnail(framePaths[0]).catch(() => null);

  // Download music if needed
  const musicPath = await downloadMusic(settings.music);

  // Calculate duration (3 seconds per sentence)
  const duration = framePaths.length * 3;
  
  // Create video from frames
  await new Promise<void>((resolve, reject) => {
    const command = ffmpeg();
    
    // Add frames with duration
    framePaths.forEach((framePath) => {
      command.input(framePath).inputOptions(["-loop 1", "-t 3"]);
    });
    
    // Build filter complex
    const filters: string[] = [
      `concat=n=${framePaths.length}:v=1:a=0[outv]`,
    ];
    
    const outputOptions = [
      "-map [outv]",
      "-c:v libx264",
      "-pix_fmt yuv420p",
      "-r 30",
      "-preset ultrafast",
    ];
    
    // Add music if available
    if (musicPath) {
      command.input(musicPath).inputOptions(["-t", duration.toString()]);
      // Music is at input index framePaths.length (after all frame inputs)
      outputOptions.push(`-map ${framePaths.length}:a`);
      outputOptions.push("-c:a aac");
      outputOptions.push("-b:a 128k");
      outputOptions.push("-shortest");
    }
    
    command
      .complexFilter(filters)
      .outputOptions(outputOptions)
      .output(videoPath)
      .on("end", async () => {
        // Clean up temp frames after successful generation
        await Promise.all(framePaths.map((fp) => fs.unlink(fp).catch(() => {})));
        resolve();
      })
      .on("error", async (err) => {
        // Clean up temp frames on error
        await Promise.all(framePaths.map((fp) => fs.unlink(fp).catch(() => {})));
        reject(err);
      })
      .run();
  });
  
  // Get file size
  const stats = await fs.stat(videoPath);
  const fileSize = stats.size;
  
  return {
    videoPath: `/videos/${path.basename(videoPath)}`,
    thumbnailPath,
    duration,
    fileSize,
  };
}

// Clean up old videos (older than 24 hours)
export async function cleanupOldVideos(): Promise<void> {
  try {
    const files = await fs.readdir(PUBLIC_DIR);
    const now = Date.now();
    const ONE_DAY = 24 * 60 * 60 * 1000;
    
    for (const file of files) {
      const filePath = path.join(PUBLIC_DIR, file);
      const stats = await fs.stat(filePath);
      
      if (now - stats.mtimeMs > ONE_DAY) {
        await fs.unlink(filePath);
        console.log(`Cleaned up old video: ${file}`);
      }
    }
  } catch (error) {
    console.error("Error cleaning up videos:", error);
  }
}
