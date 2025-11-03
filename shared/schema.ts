import { sql } from "drizzle-orm";
import { pgTable, text, varchar, timestamp, integer } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const videos = pgTable("videos", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  title: text("title").notNull(),
  script: text("script").notNull(),
  videoPath: text("video_path").notNull(),
  thumbnailPath: text("thumbnail_path"),
  duration: integer("duration").notNull(), // in seconds
  fileSize: integer("file_size").notNull(), // in bytes
  settings: text("settings").notNull(), // JSON string
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const insertVideoSchema = createInsertSchema(videos).omit({
  id: true,
  createdAt: true,
});

export type InsertVideo = z.infer<typeof insertVideoSchema>;
export type Video = typeof videos.$inferSelect;

// Script generation request
export const scriptGenerationSchema = z.object({
  topic: z.string().min(1, "Topic is required"),
});

export type ScriptGenerationRequest = z.infer<typeof scriptGenerationSchema>;

// Video generation request
export const videoGenerationSchema = z.object({
  topic: z.string().min(1, "Topic is required"),
  script: z.string().min(10, "Script must be at least 10 characters"),
  settings: z.object({
    music: z.string().default("upbeat"),
    subtitles: z.boolean().default(true),
    style: z.string().default("modern"),
  }),
});

export type VideoGenerationRequest = z.infer<typeof videoGenerationSchema>;
