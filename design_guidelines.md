# Design Guidelines: AI Video Generation Platform

## Design Approach

**Reference-Based System**: Drawing from Linear's clean productivity aesthetic and Notion's content-creation focus. This utility-focused application prioritizes workflow efficiency, clear information hierarchy, and intuitive multi-step processes.

## Typography System

**Font Stack**: 
- Primary: Inter (Google Fonts) - all UI elements, body text
- Monospace: JetBrains Mono - for technical displays (file sizes, durations, status codes)

**Hierarchy**:
- Hero/Page Titles: text-4xl md:text-5xl, font-semibold, tracking-tight
- Section Headers: text-2xl md:text-3xl, font-semibold
- Card Titles: text-lg font-medium
- Body Text: text-base, font-normal, leading-relaxed
- Labels: text-sm font-medium, uppercase tracking-wide
- Captions/Metadata: text-xs md:text-sm, opacity-70

## Layout & Spacing System

**Spacing Primitives**: Consistent use of Tailwind units: 2, 4, 6, 8, 12, 16, 24
- Micro spacing (within components): p-2, p-4, gap-2
- Component padding: p-6, p-8
- Section spacing: py-12, py-16, py-24
- Container max-width: max-w-7xl for main content

**Grid Structure**:
- Main workspace: Single column on mobile, 2-column layout on desktop (sidebar + main content)
- Video gallery: grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6
- Form layouts: Single column, max-w-2xl for optimal readability

## Core Components

### Navigation
- Fixed top navbar: h-16, backdrop-blur, border-b
- Logo/Brand: left-aligned
- Primary actions (New Video, Account): right-aligned with gap-4
- Mobile: Hamburger menu with slide-out drawer

### Video Generation Workflow
**Step Indicator**: Horizontal stepper showing 3 phases
- Script → Generate → Download
- Each step: Circular badge with number, connected by lines
- Active step: Emphasized, inactive steps: reduced opacity

**Script Input Card**:
- Prominent textarea: min-h-48, rounded-lg, border-2
- Topic input above: Large text input, text-xl
- Character counter: Bottom-right, text-sm
- Generate button: Full-width on mobile, right-aligned on desktop, px-8 py-4, text-lg font-semibold

### Video Preview Section
**Video Player**:
- Aspect ratio 16:9, max-w-4xl centered
- Custom controls overlay: Play/pause, timeline scrubber, volume, fullscreen
- Loading state: Animated skeleton with pulsing gradient
- Subtitle toggle button in controls

**Video Metadata Panel** (below/beside player):
- Duration, file size, resolution displayed as chips (px-3 py-1, rounded-full)
- Grid of 3 columns on desktop: Duration | Size | Quality

### Action Buttons
- Primary CTA (Download Video): px-6 py-3, text-base font-semibold, rounded-lg, with download icon
- Secondary actions (Edit, Regenerate): px-4 py-2, border-2, rounded-lg
- Button groups: gap-3, flex-wrap

### Video Library Grid
**Video Cards**:
- Thumbnail preview: aspect-video, rounded-lg overflow-hidden
- Hover state: Subtle scale transform (scale-105)
- Play button overlay: Centered, backdrop-blur, rounded-full
- Card footer: p-4 space with title (font-medium, truncate), date (text-sm, opacity-70), duration badge

### Progress & Status
**Generation Progress**:
- Linear progress bar: h-2, rounded-full, animated gradient shift
- Status text above: "Generating script..." "Adding music..." with animated dots
- Percentage indicator: text-sm font-mono
- Estimated time remaining: text-xs, opacity-60

**Toast Notifications**:
- Fixed bottom-right, slide-in animation
- Success/Error states with appropriate icons
- px-6 py-4, rounded-lg, backdrop-blur, border-l-4

### Forms & Inputs
**Text Areas/Inputs**:
- Border: border-2, focus ring with offset
- Padding: px-4 py-3
- Label: mb-2, font-medium, text-sm
- Placeholder: opacity-50
- Helper text: mt-1, text-xs

**Select Dropdowns** (Music, Style options):
- Custom styled select with chevron icon
- Options list: Dropdown with max-h-60, overflow-y-auto
- Selected item: Checkmark icon, font-medium

### Settings Panel
**Accordion Sections**:
- Music Selection: Expandable list with preview buttons
- Video Style: Radio group with visual examples (small thumbnail previews)
- Subtitle Options: Toggle switches for enable/customize

## Icons
**Library**: Heroicons (via CDN)
- Navigation: outline style, 24px
- Buttons: solid style, 20px
- Status indicators: mini style, 16px
- Consistent stroke-width throughout

## Images

**Hero Section**: 
Large background image showing video editing workspace/creative process (e.g., person editing videos with multiple screens, colorful timeline interface). Image should be full-width, height of 60vh on desktop, 40vh on mobile. Overlay with semi-transparent gradient for text readability.

**Feature Illustrations**: 
Three process illustrations (not photos) for the workflow:
1. Script generation - AI brain/writing icon illustration
2. Video assembly - Film strips/clips coming together
3. Download/Share - Upload cloud icon with checkmark
Each: max-w-xs, centered above feature descriptions

**Empty States**:
- No videos yet: Illustration of film clapperboard or video camera, max-w-sm centered
- Generation in progress: Animated illustration of gears/cogs turning

## Accessibility & Interaction

- Focus indicators: ring-2, ring-offset-2 on all interactive elements
- Keyboard navigation: Full tab order through workflow
- Screen reader labels: All icon buttons have aria-labels
- Loading states: aria-live regions for status updates
- Video controls: Full keyboard support (Space, arrow keys)

## Responsive Behavior

**Breakpoints**:
- Mobile-first approach
- md: 768px - Two-column layouts emerge
- lg: 1024px - Full desktop experience with sidebar
- xl: 1280px - Maximum container width reached

**Mobile Optimizations**:
- Stack all multi-column layouts to single column
- Video player: Full width, sticky controls
- Bottom sheet for settings instead of sidebar
- Touch-optimized buttons: min-h-12, increased tap targets

## Animation Principles

**Minimal & Purposeful**:
- Page transitions: None (instant navigation)
- Component reveals: Simple fade-in on mount
- Progress indicators: Smooth indeterminate animation
- Button interactions: Built-in states only (no custom hovers)
- Video thumbnail hover: Scale transform (0.2s ease)

## Information Density

**Dashboard View**:
- Generous whitespace between video cards (gap-6)
- Clear visual separation with subtle borders
- Scannable grid layout, not cluttered

**Generation View**:
- Focused single-task interface
- Large input areas, clear calls-to-action
- Progress information always visible but not overwhelming