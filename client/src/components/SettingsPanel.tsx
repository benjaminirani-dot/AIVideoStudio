import { Card } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Music, Subtitles, Palette } from "lucide-react";
import { Button } from "@/components/ui/button";

interface SettingsPanelProps {
  settings: {
    music: string;
    subtitles: boolean;
    style: string;
  };
  onSettingsChange: (settings: any) => void;
}

export default function SettingsPanel({
  settings,
  onSettingsChange,
}: SettingsPanelProps) {
  return (
    <Card className="p-6">
      <h3 className="text-lg font-semibold mb-4">Video Settings</h3>
      <div className="space-y-6">
        <div className="space-y-2">
          <Label htmlFor="music" className="flex items-center gap-2 text-sm font-medium">
            <Music className="w-4 h-4" />
            Background Music
          </Label>
          <Select
            value={settings.music}
            onValueChange={(value) =>
              onSettingsChange({ ...settings, music: value })
            }
          >
            <SelectTrigger id="music" data-testid="select-music">
              <SelectValue placeholder="Select music" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="upbeat">Upbeat & Energetic</SelectItem>
              <SelectItem value="calm">Calm & Relaxing</SelectItem>
              <SelectItem value="corporate">Corporate & Professional</SelectItem>
              <SelectItem value="cinematic">Cinematic & Epic</SelectItem>
              <SelectItem value="none">No Music</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <Label htmlFor="style" className="flex items-center gap-2 text-sm font-medium">
            <Palette className="w-4 h-4" />
            Video Style
          </Label>
          <Select
            value={settings.style}
            onValueChange={(value) =>
              onSettingsChange({ ...settings, style: value })
            }
          >
            <SelectTrigger id="style" data-testid="select-style">
              <SelectValue placeholder="Select style" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="modern">Modern & Minimalist</SelectItem>
              <SelectItem value="dynamic">Dynamic & Bold</SelectItem>
              <SelectItem value="professional">Professional</SelectItem>
              <SelectItem value="creative">Creative & Artistic</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="flex items-center justify-between">
          <Label
            htmlFor="subtitles"
            className="flex items-center gap-2 text-sm font-medium cursor-pointer"
          >
            <Subtitles className="w-4 h-4" />
            Enable Subtitles
          </Label>
          <Switch
            id="subtitles"
            checked={settings.subtitles}
            onCheckedChange={(checked) =>
              onSettingsChange({ ...settings, subtitles: checked })
            }
            data-testid="switch-subtitles"
          />
        </div>

        <Button
          variant="secondary"
          className="w-full"
          onClick={() => console.log("Settings saved:", settings)}
          data-testid="button-save-settings"
        >
          Apply Settings
        </Button>
      </div>
    </Card>
  );
}
