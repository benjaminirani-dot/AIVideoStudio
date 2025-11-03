# AI Video Studio

## Overview
AI Video Studio is a full-stack web application designed to generate AI-powered videos from text topics. Users provide a topic, and the application leverages OpenAI's GPT-4 to automatically generate a script. Users can then customize video settings such as background music, subtitles, and visual style before producing a complete video with text overlays. The platform also includes a video library for managing and viewing generated content. The project aims to provide a fast, customizable, and cost-effective solution for video content creation.

## User Preferences
- Preferred communication style: Simple, everyday language
- Development approach: Modern, production-ready implementations with proper error handling

## System Architecture

### UI/UX Decisions
The frontend is built with React and TypeScript, using Vite for development. It features a modern, clean UI with `shadcn/ui` components based on Radix UI and styled with Tailwind CSS, supporting both light and dark modes. Typography uses Inter for body text and JetBrains Mono for technical displays. The application provides a multi-step form for video generation, real-time progress indicators, and a video library with a dedicated player.

### Technical Implementations

**Frontend**
- **Framework**: React with TypeScript
- **Build Tool**: Vite
- **Routing**: Wouter
- **State Management**: TanStack Query for server state and caching, local component state for UI
- **UI Components**: shadcn/ui, Tailwind CSS
- **Key Features**: Multi-step video generation, settings panel, video library, theme toggle.

**Backend**
- **Server**: Express.js with TypeScript
- **API Design**: RESTful endpoints (`/api/generate-script`, `/api/generate-video`, `/api/videos`)
- **Video Generation Pipeline**:
    1.  **Script Generation**: Uses OpenAI GPT-4o-mini (temperature 0.7, max tokens 500) to generate scripts of 150-200 words.
    2.  **Text Frame Generation**: Server-side Canvas API generates PNG frames with text overlays based on selected visual styles and optional subtitles.
    3.  **Thumbnail Generation**: Creates a 640x360 JPEG thumbnail from the first frame.
    4.  **Video Assembly**: FFmpeg concatenates frames (3 seconds per sentence), downloads and mixes background music, and outputs H.264 MP4 with AAC audio at 30fps.
- **File Management**: Generated videos are stored in `public/videos`, temporary frames in `temp_videos`, with automatic cleanup of temporary files and old videos (24-hour retention).
- **Storage**: Currently uses an in-memory `MemStorage` (Map-based) for video metadata, designed with an `IStorage` interface for future database migration.

### System Design Choices
- **In-Memory Storage**: Chosen for rapid development and easy MVP deployment, with a clear path for future database integration.
- **FFmpeg for Video Processing**: Provides full control over video generation, avoids per-video API costs, and allows extensive customization.
- **Text Overlays**: Prioritized for faster generation, scalability, consistent visual style, and lower complexity compared to stock footage.
- **Client-Side Progress Simulation**: Simplifies backend implementation for the MVP, acknowledging future upgrade potential for real-time progress.

## External Dependencies

### AI/ML Services
-   **OpenAI API**: Utilized for script generation via the `gpt-4o-mini` model. Requires `OPENAI_API_KEY`.

### Media Processing
-   **FFmpeg**: Used for video assembly, encoding, and integrating background music and subtitles. Installed as a system package.
-   **Canvas**: Server-side library for generating image frames with text overlays, supporting various visual styles and text rendering. Requires system dependencies like `cairo` and `pango`.

### Background Music Sources
-   **SoundHelix MP3 Tracks**: Provides free sample music used for various mood settings (Upbeat, Calm, Corporate, Cinematic). Music files are cached locally after the initial download.

### Task Scheduling
-   **node-cron**: Manages scheduled cleanup of generated video files older than 24 hours to prevent disk space accumulation.