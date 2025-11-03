import { useState } from "react";
import SettingsPanel from "../SettingsPanel";

export default function SettingsPanelExample() {
  const [settings, setSettings] = useState({
    music: "upbeat",
    subtitles: true,
    style: "modern",
  });

  return (
    <SettingsPanel settings={settings} onSettingsChange={setSettings} />
  );
}
