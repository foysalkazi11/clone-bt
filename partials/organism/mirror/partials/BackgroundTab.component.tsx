import React, { useCallback } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faUpload } from "@fortawesome/pro-solid-svg-icons";
import {
  useMirror,
  BackgroundSettings,
  defaultBackgroundSettings,
} from "./contexts/MirrorContext";
import notification from "library/notification";

interface BackgroundPreset {
  id: string;
  name: string;
  thumbnail: string;
}

interface BackgroundTabProps {
  onBackgroundChange?: (settings: BackgroundSettings) => void;
  initialBackgroundSettings?: BackgroundSettings;
}

// Preset backgrounds
const presetBackgroundsDevelopment: BackgroundPreset[] = [
  {
    id: "none",
    name: "None",
    thumbnail: "/assets/images/backgrounds/none.jpg",
  },
  {
    id: "office1",
    name: "Office",
    thumbnail:
      "https://development-bigtopa-bucket.s3.us-east-1.amazonaws.com/assets/images/background/office1.jpg",
  },
  {
    id: "home1",
    name: "Home",
    thumbnail:
      "https://development-bigtopa-bucket.s3.us-east-1.amazonaws.com/assets/images/background/home1.jpg",
  },
  {
    id: "nature1",
    name: "Nature",
    thumbnail:
      "https://development-bigtopa-bucket.s3.us-east-1.amazonaws.com/assets/images/background/nature1.jpg",
  },
  {
    id: "abstract1",
    name: "Abstract",
    thumbnail:
      "https://development-bigtopa-bucket.s3.us-east-1.amazonaws.com/assets/images/background/abstract1.jpg",
  },
  {
    id: "city1",
    name: "City",
    thumbnail:
      "https://development-bigtopa-bucket.s3.us-east-1.amazonaws.com/assets/images/background/city1.jpg",
  },
  {
    id: "library1",
    name: "Library",
    thumbnail:
      "https://development-bigtopa-bucket.s3.us-east-1.amazonaws.com/assets/images/background/library1.jpg",
  },
  {
    id: "beach1",
    name: "Beach",
    thumbnail:
      "https://development-bigtopa-bucket.s3.us-east-1.amazonaws.com/assets/images/background/beach1.jpg",
  },
];

const presetBackgroundsProduction: BackgroundPreset[] = [
  {
    id: "none",
    name: "None",
    thumbnail: "/assets/images/backgrounds/none.jpg",
  },
  {
    id: "office1",
    name: "Office",
    thumbnail:
      "https://bigtopa-bucket.s3.us-east-1.amazonaws.com/assets/images/background/office1.jpg",
  },
  {
    id: "home1",
    name: "Home",
    thumbnail:
      "https://bigtopa-bucket.s3.us-east-1.amazonaws.com/assets/images/background/home1.jpg",
  },
  {
    id: "nature1",
    name: "Nature",
    thumbnail:
      "https://bigtopa-bucket.s3.us-east-1.amazonaws.com/assets/images/background/nature1.jpg",
  },
  {
    id: "abstract1",
    name: "Abstract",
    thumbnail:
      "https://bigtopa-bucket.s3.us-east-1.amazonaws.com/assets/images/background/abstract1.jpg",
  },
  {
    id: "city1",
    name: "City",
    thumbnail:
      "https://bigtopa-bucket.s3.us-east-1.amazonaws.com/assets/images/background/city1.jpg",
  },
  {
    id: "library1",
    name: "Library",
    thumbnail:
      "https://bigtopa-bucket.s3.us-east-1.amazonaws.com/assets/images/background/library1.jpg",
  },
  {
    id: "beach1",
    name: "Beach",
    thumbnail:
      "https://bigtopa-bucket.s3.us-east-1.amazonaws.com/assets/images/background/beach1.jpg",
  },
];

// Select the appropriate preset backgrounds based on environment
const presetBackgrounds =
  process.env.NODE_ENV === "production"
    ? presetBackgroundsProduction
    : presetBackgroundsDevelopment;

const BackgroundTab: React.FC<BackgroundTabProps> = ({
  onBackgroundChange,
  initialBackgroundSettings,
}) => {
  const { backgroundSettings, updateBackgroundSettings } = useMirror();
  const fileInputRef = React.useRef<HTMLInputElement>(null);

  // Background handlers
  const handleBlurToggle = useCallback(() => {
    if (!backgroundSettings) return;
    const newSettings = {
      ...backgroundSettings,
      backgroundBlur: {
        ...backgroundSettings.backgroundBlur,
        enabled: !backgroundSettings.backgroundBlur.enabled,
      },
    };
    updateBackgroundSettings(newSettings);
    onBackgroundChange?.(newSettings);
  }, [backgroundSettings, updateBackgroundSettings, onBackgroundChange]);

  const handleBlurLevelChange = useCallback(
    (level: "light" | "medium" | "strong") => {
      if (!backgroundSettings) return;
      const newSettings = {
        ...backgroundSettings,
        backgroundBlur: {
          ...backgroundSettings.backgroundBlur,
          level,
        },
      };
      updateBackgroundSettings(newSettings);
      onBackgroundChange?.(newSettings);
    },
    [backgroundSettings, updateBackgroundSettings, onBackgroundChange],
  );

  const handleBackgroundSelect = useCallback(
    (type: "none" | "preset", presetId?: string) => {
      if (!backgroundSettings) return;
      const newSettings = {
        ...backgroundSettings,
        virtualBackground: {
          type,
          presetId,
          customUrl:
            type === "none"
              ? undefined
              : backgroundSettings.virtualBackground.customUrl,
        },
      };
      updateBackgroundSettings(newSettings);
      onBackgroundChange?.(newSettings);
    },
    [backgroundSettings, updateBackgroundSettings, onBackgroundChange],
  );

  const handleCustomBackgroundUpload = useCallback(
    (event: React.ChangeEvent<HTMLInputElement>) => {
      if (!backgroundSettings) return;
      const file = event.target.files?.[0];
      if (file && file.size <= 5 * 1024 * 1024) {
        // 5MB limit
        const url = URL.createObjectURL(file);
        const newSettings = {
          ...backgroundSettings,
          virtualBackground: {
            type: "custom" as const,
            customUrl: url,
          },
        };
        updateBackgroundSettings(newSettings);
        onBackgroundChange?.(newSettings);
      } else {
        notification("error", "Please select a JPG or PNG file under 5MB");
      }
    },
    [backgroundSettings, updateBackgroundSettings, onBackgroundChange],
  );

  const handleResetBackground = useCallback(() => {
    // if (!backgroundSettings) return;
    updateBackgroundSettings(defaultBackgroundSettings);
    onBackgroundChange?.(defaultBackgroundSettings);
  }, [updateBackgroundSettings, onBackgroundChange]);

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

  if (!backgroundSettings) {
    return null;
  }

  console.log({ backgroundSettings });

  return (
    <div className="space-y-6">
      {/* Background Blur */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-sm font-medium text-gray-900">
            Background Blur
          </span>
          <Toggle
            enabled={backgroundSettings.backgroundBlur.enabled}
            onChange={handleBlurToggle}
          />
        </div>

        {backgroundSettings.backgroundBlur.enabled && (
          <div className="flex gap-2">
            {(["light", "medium", "strong"] as const).map((level) => (
              <button
                key={level}
                onClick={() => handleBlurLevelChange(level)}
                className={`flex-1 py-2 px-3 text-xs border rounded-md transition-colors ${
                  backgroundSettings.backgroundBlur.level === level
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

      {/* Virtual Backgrounds */}
      <div className="space-y-3">
        <span className="text-sm font-medium text-gray-900">
          Virtual Backgrounds
        </span>
        <div className="grid grid-cols-3 gap-2">
          {presetBackgrounds.map((bg) => (
            <button
              key={bg.id}
              onClick={() =>
                handleBackgroundSelect(
                  bg.id === "none" ? "none" : "preset",
                  bg.id,
                )
              }
              className={`aspect-video rounded-md overflow-hidden border-2 transition-colors border-solid ${
                backgroundSettings.virtualBackground.presetId === bg.id ||
                (bg.id === "none" &&
                  backgroundSettings.virtualBackground.type === "none")
                  ? "border-orange-500"
                  : "border-gray-200 hover:border-gray-300"
              }`}
            >
              <div className="w-full h-full bg-gray-100 flex items-center justify-center text-xs text-gray-500">
                {bg.id === "none" ? (
                  bg.name
                ) : (
                  <img
                    src={bg?.thumbnail}
                    alt={bg?.name}
                    className="w-full h-full object-cover"
                  />
                )}
              </div>
            </button>
          ))}

          {/* Custom Upload */}
          <button
            onClick={() => fileInputRef.current?.click()}
            className="aspect-video rounded-md border-2 border-dashed border-gray-300 hover:border-orange-500 hover:bg-orange-50 flex items-center justify-center transition-colors"
          >
            <FontAwesomeIcon
              icon={faUpload}
              className="text-gray-400 text-lg"
            />
          </button>
        </div>

        <input
          ref={fileInputRef}
          type="file"
          accept="image/jpeg,image/png"
          onChange={handleCustomBackgroundUpload}
          className="hidden"
        />
      </div>

      <button
        onClick={handleResetBackground}
        className="w-full py-2 text-sm text-gray-600 border border-gray-300 rounded-md hover:bg-gray-50 transition-colors"
      >
        Reset to Default
      </button>
    </div>
  );
};

export default BackgroundTab;
