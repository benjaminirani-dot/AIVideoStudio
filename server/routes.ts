import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { generateScript } from "./services/openai";
import { generateVideo, cleanupOldVideos } from "./services/videoGenerator";
import {
  scriptGenerationSchema,
  videoGenerationSchema,
} from "@shared/schema";
import cron from "node-cron";
import express from "express";
import path from "path";

export async function registerRoutes(app: Express): Promise<Server> {
  // Serve static video files
  app.use("/videos", express.static(path.join(process.cwd(), "public", "videos")));

  // Generate script from topic
  app.post("/api/generate-script", async (req, res) => {
    try {
      const { topic } = scriptGenerationSchema.parse(req.body);
      
      const script = await generateScript(topic);
      
      res.json({ success: true, script });
    } catch (error: any) {
      console.error("Script generation error:", error);
      res.status(400).json({
        success: false,
        message: error.message || "Failed to generate script",
      });
    }
  });

  // Generate video
  app.post("/api/generate-video", async (req, res) => {
    try {
      const { topic, script, settings } = videoGenerationSchema.parse(req.body);
      
      // Generate video
      const result = await generateVideo(script, settings);
      
      // Save to storage
      const video = await storage.createVideo({
        title: topic,
        script,
        videoPath: result.videoPath,
        thumbnailPath: result.thumbnailPath ?? null,
        duration: result.duration,
        fileSize: result.fileSize,
        settings: JSON.stringify(settings),
      });
      
      res.json({ success: true, video });
    } catch (error: any) {
      console.error("Video generation error:", error);
      res.status(500).json({
        success: false,
        message: error.message || "Failed to generate video",
      });
    }
  });

  // Get all videos
  app.get("/api/videos", async (_req, res) => {
    try {
      const videos = await storage.getAllVideos();
      res.json({ success: true, videos });
    } catch (error: any) {
      console.error("Get videos error:", error);
      res.status(500).json({
        success: false,
        message: "Failed to fetch videos",
      });
    }
  });

  // Get single video
  app.get("/api/videos/:id", async (req, res) => {
    try {
      const video = await storage.getVideo(req.params.id);
      
      if (!video) {
        return res.status(404).json({
          success: false,
          message: "Video not found",
        });
      }
      
      res.json({ success: true, video });
    } catch (error: any) {
      console.error("Get video error:", error);
      res.status(500).json({
        success: false,
        message: "Failed to fetch video",
      });
    }
  });

  // Delete video
  app.delete("/api/videos/:id", async (req, res) => {
    try {
      await storage.deleteVideo(req.params.id);
      res.json({ success: true });
    } catch (error: any) {
      console.error("Delete video error:", error);
      res.status(500).json({
        success: false,
        message: "Failed to delete video",
      });
    }
  });

  // Schedule cleanup job - runs every hour
  cron.schedule("0 * * * *", () => {
    console.log("Running video cleanup job...");
    cleanupOldVideos();
  });

  const httpServer = createServer(app);

  return httpServer;
}
