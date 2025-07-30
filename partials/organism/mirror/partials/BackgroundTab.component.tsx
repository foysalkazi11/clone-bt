import React, { useCallback, useEffect, useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faUpload } from "@fortawesome/pro-solid-svg-icons";
import {
  useMirror,
  BackgroundSettings,
  defaultBackgroundSettings,
} from "./contexts/MirrorContext";
import notification from "library/notification";
import { usePreview } from "@av-meetup-react/contexts";
import { useBrowserStorage } from "@av-meetup-react/hooks";
import { AVStorageMap, PreviewBlurLevel } from "@av-meetup-react/types";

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
const imageURL = (path: string) => {
  return new URL(path, window.location.origin).toString();
};

const presetBackgroundsDevelopment: BackgroundPreset[] = [
  {
    id: "none",
    name: "None",
    thumbnail: "/assets/images/backgrounds/none.jpg",
  },
  {
    id: "office1",
    name: "Office",
    thumbnail: "/virtual-backgrounds/image1.jpg",
  },
  {
    id: "home1",
    name: "Home",
    thumbnail: "/virtual-backgrounds/image2.jpg",
  },
  {
    id: "nature1",
    name: "Nature",
    thumbnail: "/virtual-backgrounds/image3.jpg",
  },
  {
    id: "abstract1",
    name: "Abstract",
    thumbnail: "/virtual-backgrounds/image4.jpg",
  },
  {
    id: "city1",
    name: "City",
    thumbnail: "/virtual-backgrounds/image5.jpg",
  },
  {
    id: "library1",
    name: "Library",
    thumbnail: "/virtual-backgrounds/image6.jpg",
  },
  {
    id: "forest1",
    name: "Forest",
    thumbnail: "/virtual-backgrounds/image7.jpg",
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
    thumbnail: "/virtual-backgrounds/image1.jpg",
  },
  {
    id: "home1",
    name: "Home",
    thumbnail: "/virtual-backgrounds/image2.jpg",
  },
  {
    id: "nature1",
    name: "Nature",
    thumbnail: "/virtual-backgrounds/image3.jpg",
  },
  {
    id: "abstract1",
    name: "Abstract",
    thumbnail: "/virtual-backgrounds/image4.jpg",
  },
  {
    id: "city1",
    name: "City",
    thumbnail: "/virtual-backgrounds/image5.jpg",
  },
  {
    id: "library1",
    name: "Library",
    thumbnail: "/virtual-backgrounds/image6.jpg",
  },
  {
    id: "forest1",
    name: "Forest",
    thumbnail: "/virtual-backgrounds/image7.jpg",
  },
];

// Select the appropriate preset backgrounds based on the environment
const presetBackgrounds =
  process.env.NODE_ENV === "production"
    ? presetBackgroundsProduction
    : presetBackgroundsDevelopment;

// Toggle component
const Toggle: React.FC<{ isToggled: boolean; onChange: () => void }> = ({
  isToggled,
  onChange,
}) => (
  <button
    onClick={onChange}
    className={`relative w-11 h-6 rounded-full transition-colors ${
      isToggled ? "bg-primary" : "bg-gray-300"
    }`}
  >
    <div
      className={`absolute w-5 h-5 bg-white rounded-full top-0.5 transition-transform shadow-sm ${
        isToggled ? "translate-x-5" : "translate-x-0.5"
      }`}
    />
  </button>
);

const BackgroundTab: React.FC<BackgroundTabProps> = ({
  onBackgroundChange,
  initialBackgroundSettings,
}) => {
  const { backgroundSettings, updateBackgroundSettings } = useMirror();
  const [selectedBackgroundId, setSelectedBackgroundId] =
    useState<string>("none");
  const [selectedBlurLevel, setSelectedBlurLevel] = useState<
    "light" | "medium" | "strong" | null
  >(null);
  const fileInputRef = React.useRef<HTMLInputElement>(null);
  const [isToggled, setIsToggled] = useState(false);
  const { actions } = usePreview();
  const { getValue } = useBrowserStorage<AVStorageMap>("session");
  const [sessionState, setSessionState] = useState<
    AVStorageMap["session-state"] | null
  >(null);

  useEffect(() => {
    const storedState = getValue("session-state");
    if (storedState) {
      setSessionState(storedState);
    }
  }, [getValue]);

  useEffect(() => {
    if (!sessionState) return;

    const { virtualBackgroundUrl, backgroundType, blurLevel } = sessionState;

    if (backgroundType === "virtual" && virtualBackgroundUrl) {
      const selectedPreset = presetBackgrounds.find(
        (preset) => preset.id === virtualBackgroundUrl,
      );

      if (selectedPreset?.id === "none") {
        actions.removeFilters();
        return;
      }

      const customUrl = imageURL(
        selectedPreset?.thumbnail || virtualBackgroundUrl,
      );

      const newSettings = {
        ...backgroundSettings,
        virtualBackground: {
          type: "virtual",
          virtualBackgroundUrl: customUrl,
        },
        backgroundBlur: {
          type: backgroundSettings?.backgroundType,
          enabled: false,
          level: backgroundSettings?.backgroundBlur?.level ?? "none",
        },
      };

      actions.removeFilters();
      actions.updateVirtualBackgroundUrl(customUrl);
      updateBackgroundSettings(newSettings);
      onBackgroundChange?.(newSettings);
      setSelectedBackgroundId(virtualBackgroundUrl); // Keep UI in sync
    }

    if (backgroundType === "blur" && blurLevel && blurLevel !== "none") {
      setIsToggled(true);
      const newSettings = {
        ...backgroundSettings,
        virtualBackground: {
          type: "virtual",
          virtualBackgroundUrl: "",
        },
        backgroundBlur: {
          type: backgroundSettings?.backgroundType,
          enabled: true,
          level: backgroundSettings?.backgroundBlur?.level ?? "none",
        },
      };

      actions.removeFilters();
      actions.updateVirtualBackgroundUrl("");
      actions.updateBlurLevel(blurLevel);
      updateBackgroundSettings(newSettings);
      onBackgroundChange?.(newSettings);
      setSelectedBlurLevel(blurLevel);
    }
  }, [sessionState]);

  const handleBlurToggle = useCallback(() => {
    if (!backgroundSettings) return;

    const newEnabled = !backgroundSettings.backgroundBlur.enabled;
    setIsToggled(newEnabled);
  }, [backgroundSettings]);

  const handleBlurLevelChange = useCallback(
    (level: "light" | "medium" | "strong") => {
      setSelectedBlurLevel(level);

      const newSettings: BackgroundSettings = {
        ...backgroundSettings,
        backgroundBlur: {
          ...backgroundSettings?.backgroundBlur,
          enabled: false,
          level: level || selectedBlurLevel,
        },
        virtualBackground: {
          virtualBackgroundUrl: "",
        },
        backgroundType: {
          backgroundType: "blur",
        },
      };

      actions.updateBlurLevel(level);
      updateBackgroundSettings(newSettings);
      onBackgroundChange?.(newSettings);
    },
    [
      actions,
      backgroundSettings,
      onBackgroundChange,
      selectedBlurLevel,
      updateBackgroundSettings,
    ],
  );

  const handleBackgroundSelect = useCallback(
    (virtualBackgroundUrl?: string) => {
      setSelectedBackgroundId(virtualBackgroundUrl ?? "none");

      const selectedPreset = presetBackgrounds.find(
        (preset) => preset.id === virtualBackgroundUrl,
      );

      const customUrl = imageURL(selectedPreset!.thumbnail);

      const newSettings = {
        ...backgroundSettings,
        virtualBackground: {
          type: "virtual",
          virtualBackgroundUrl: customUrl,
        },
        // Ensure backgroundBlur is always defined
        backgroundBlur: {
          type: backgroundSettings?.backgroundType,
          enabled: false,
          level: backgroundSettings?.backgroundBlur?.level ?? "none",
        },
      };
      actions.updateVirtualBackgroundUrl(customUrl);
      updateBackgroundSettings(newSettings);
      onBackgroundChange?.(newSettings);
    },
    [actions, onBackgroundChange, updateBackgroundSettings, backgroundSettings],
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
            type: "virtual",
            virtualBackgroundUrl: url,
          },
        };

        updateBackgroundSettings(newSettings);
        onBackgroundChange?.(newSettings);
        actions.updateVirtualBackgroundUrl(url!);
      } else {
        notification("error", "Please select a JPG or PNG file under 5MB");
      }
    },
    [backgroundSettings, updateBackgroundSettings, onBackgroundChange, actions],
  );

  const handleResetBackground = useCallback(() => {
    if (!backgroundSettings) return;
    updateBackgroundSettings(defaultBackgroundSettings);
    onBackgroundChange?.(defaultBackgroundSettings);
    actions.removeFilters();
  }, [
    actions,
    backgroundSettings,
    onBackgroundChange,
    updateBackgroundSettings,
  ]);

  return (
    <div className="space-y-6">
      {/* Background Blur */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-sm font-medium text-gray-900">
            Background Blur
          </span>
          <Toggle isToggled={isToggled} onChange={handleBlurToggle} />
        </div>

        {isToggled && (
          <div className="flex space-x-2 mt-2">
            {["light", "medium", "strong"].map((level) => (
              <button
                key={level}
                onClick={() =>
                  handleBlurLevelChange(level as "light" | "medium" | "strong")
                }
                className={`px-3 py-1 rounded transition-colors ${
                  selectedBlurLevel === level
                    ? "bg-orange-500 text-white"
                    : "bg-gray-200 hover:bg-gray-300"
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
              onClick={() => handleBackgroundSelect(bg.id)}
              className={`aspect-video rounded-md overflow-hidden border-2 transition-colors border-solid ${
                selectedBackgroundId === bg.id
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
