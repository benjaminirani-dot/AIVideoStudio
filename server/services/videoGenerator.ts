import ffmpeg from "fluent-ffmpeg";
import { createCanvas, registerFont } from "canvas";
import { promises as fs } from "fs";
import path from "path";
import { randomUUID } from "crypto";

const TEMP_DIR = path.join(process.cwd(), "temp_videos");
const PUBLIC_DIR = path.join(process.cwd(), "public", "videos");

// Ensure directories exist
async function ensureDirectories() {
  await fs.mkdir(TEMP_DIR, { recursive: true });
  await fs.mkdir(PUBLIC_DIR, { recursive: true });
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

// Generate frames with text overlays
async function generateTextFrames(
  script: string,
  style: string
): Promise<string[]> {
  const framePaths: string[] = [];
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
    
    // Save frame
    const framePath = path.join(TEMP_DIR, `frame_${i}_${randomUUID()}.png`);
    const buffer = canvas.toBuffer("image/png");
    await fs.writeFile(framePath, buffer);
    framePaths.push(framePath);
  }
  
  return framePaths;
}

// Generate thumbnail from first frame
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

// Create video from frames
export async function generateVideo(
  script: string,
  settings: VideoSettings
): Promise<VideoGenerationResult> {
  const videoId = randomUUID();
  const videoPath = path.join(PUBLIC_DIR, `video_${videoId}.mp4`);
  
  // Generate text frames
  const framePaths = await generateTextFrames(script, settings.style);
  
  if (framePaths.length === 0) {
    throw new Error("Failed to generate video frames");
  }

  // Calculate duration (3 seconds per sentence)
  const duration = framePaths.length * 3;
  
  // Create video from frames
  await new Promise<void>((resolve, reject) => {
    const command = ffmpeg();
    
    // Add frames with duration
    framePaths.forEach((framePath) => {
      command.input(framePath).inputOptions(["-loop 1", "-t 3"]);
    });
    
    command
      .complexFilter([
        `concat=n=${framePaths.length}:v=1:a=0[outv]`,
      ])
      .outputOptions([
        "-map [outv]",
        "-c:v libx264",
        "-pix_fmt yuv420p",
        "-r 30",
        "-preset ultrafast",
      ])
      .output(videoPath)
      .on("end", async () => {
        // Clean up temp frames
        await Promise.all(framePaths.map((fp) => fs.unlink(fp).catch(() => {})));
        resolve();
      })
      .on("error", (err) => {
        // Clean up temp frames on error
        Promise.all(framePaths.map((fp) => fs.unlink(fp).catch(() => {})));
        reject(err);
      })
      .run();
  });
  
  // Generate thumbnail
  const thumbnailPath = await generateThumbnail(framePaths[0]).catch(() => null);
  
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
