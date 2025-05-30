import React, { useCallback } from "react";
import {
  useMirror,
  AppearanceSettings,
  defaultAppearanceSettings,
} from "./contexts/MirrorContext";

interface AppearanceTabProps {
  onAppearanceChange?: (settings: AppearanceSettings) => void;
  initialAppearanceSettings?: AppearanceSettings;
}

const AppearanceTab: React.FC<AppearanceTabProps> = ({
  onAppearanceChange,
  initialAppearanceSettings,
}) => {
  const { appearanceSettings, updateAppearanceSettings } = useMirror();

  // Appearance handlers
  const handleBrightnessChange = useCallback(
    (brightness: number) => {
      if (!appearanceSettings) return;
      const newSettings = {
        ...appearanceSettings,
        brightness,
      };
      updateAppearanceSettings(newSettings);
      onAppearanceChange?.(newSettings);
    },
    [appearanceSettings, updateAppearanceSettings, onAppearanceChange],
  );

  const handleTouchupToggle = useCallback(() => {
    if (!appearanceSettings) return;
    const newSettings = {
      ...appearanceSettings,
      touchupFilter: {
        ...appearanceSettings.touchupFilter,
        enabled: !appearanceSettings.touchupFilter.enabled,
      },
    };
    updateAppearanceSettings(newSettings);
    onAppearanceChange?.(newSettings);
  }, [appearanceSettings, updateAppearanceSettings, onAppearanceChange]);

  const handleTouchupLevelChange = useCallback(
    (level: "subtle" | "moderate" | "strong") => {
      if (!appearanceSettings) return;
      const newSettings = {
        ...appearanceSettings,
        touchupFilter: {
          ...appearanceSettings.touchupFilter,
          level,
        },
      };
      updateAppearanceSettings(newSettings);
      onAppearanceChange?.(newSettings);
    },
    [appearanceSettings, updateAppearanceSettings, onAppearanceChange],
  );

  const handleSkinToneToggle = useCallback(() => {
    if (!appearanceSettings) return;
    const newSettings = {
      ...appearanceSettings,
      skinToneEnhancement: !appearanceSettings.skinToneEnhancement,
    };
    updateAppearanceSettings(newSettings);
    onAppearanceChange?.(newSettings);
  }, [appearanceSettings, updateAppearanceSettings, onAppearanceChange]);

  const handleLowLightToggle = useCallback(() => {
    if (!appearanceSettings) return;
    const newSettings = {
      ...appearanceSettings,
      lowLightEnhancement: !appearanceSettings.lowLightEnhancement,
    };
    updateAppearanceSettings(newSettings);
    onAppearanceChange?.(newSettings);
  }, [appearanceSettings, updateAppearanceSettings, onAppearanceChange]);

  const handleResetAppearance = useCallback(() => {
    // if (!appearanceSettings) return;
    updateAppearanceSettings(defaultAppearanceSettings);
    onAppearanceChange?.(defaultAppearanceSettings);
  }, [updateAppearanceSettings, onAppearanceChange]);

  // Toggle component
  const Toggle: React.FC<{ enabled: boolean; onChange: () => void }> = ({
    enabled,
    onChange,
  }) => (
    <button
      onClick={onChange}
      className={`relative w-11 h-6 rounded-full transition-colors ${
        enabled ? "bg-primary" : "bg-gray-300"
      }`}
    >
      <div
        className={`absolute w-5 h-5 bg-white rounded-full top-0.5 transition-transform shadow-sm ${
          enabled ? "translate-x-5" : "translate-x-0.5"
        }`}
      />
    </button>
  );

  if (!appearanceSettings) {
    return null;
  }

  return (
    <div className="space-y-6">
      {/* Brightness */}
      <div className="space-y-3">
        <span className="text-sm font-medium text-gray-900">Brightness</span>
        <div className="space-y-2">
          <input
            type="range"
            min="1"
            max="5"
            value={appearanceSettings.brightness}
            onChange={(e) => handleBrightnessChange(Number(e.target.value))}
            className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-primary [&::-webkit-slider-thumb]:cursor-pointer"
          />
          <div className="flex justify-between text-xs text-gray-500">
            <span>Dark</span>
            <span>Normal</span>
            <span>Bright</span>
          </div>
        </div>
      </div>

      {/* Touch-up Filter */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-sm font-medium text-gray-900">
            Touch-up Filter
          </span>
          <Toggle
            enabled={appearanceSettings.touchupFilter.enabled}
            onChange={handleTouchupToggle}
          />
        </div>

        {appearanceSettings.touchupFilter.enabled && (
          <div className="flex gap-2">
            {(["subtle", "moderate", "strong"] as const).map((level) => (
              <button
                key={level}
                onClick={() => handleTouchupLevelChange(level)}
                className={`flex-1 py-1.5 px-2 text-xs border rounded transition-colors ${
                  appearanceSettings.touchupFilter.level === level
                    ? "bg-primary text-white border-primary"
                    : "bg-white text-gray-700 border-gray-300 hover:border-gray-400"
                }`}
              >
                {level.charAt(0).toUpperCase() + level.slice(1)}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Individual Features */}
      <div className="space-y-4">
        <div className="flex items-center justify-between py-3 border-b border-gray-100">
          <div>
            <div className="text-sm text-gray-900">Skin Tone Enhancement</div>
            <div className="text-xs text-gray-500">
              Natural skin tone adjustment
            </div>
          </div>
          <Toggle
            enabled={appearanceSettings.skinToneEnhancement}
            onChange={handleSkinToneToggle}
          />
        </div>

        <div className="flex items-center justify-between py-3">
          <div>
            <div className="text-sm text-gray-900">Low-light Enhancement</div>
            <div className="text-xs text-gray-500">
              Automatic adjustment for dim lighting
            </div>
          </div>
          <Toggle
            enabled={appearanceSettings.lowLightEnhancement}
            onChange={handleLowLightToggle}
          />
        </div>
      </div>

      <button
        onClick={handleResetAppearance}
        className="w-full py-2 text-sm text-gray-600 border border-gray-300 rounded-md hover:bg-gray-50 transition-colors"
      >
        Reset to Default
      </button>
    </div>
  );
};

export default AppearanceTab;
