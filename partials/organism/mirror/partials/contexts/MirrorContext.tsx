import React, {
  createContext,
  useContext,
  useCallback,
  useState,
  useEffect,
} from "react";
import { settingsApi } from "../settingsApi";
import { useBrowserStorage } from "@av-meetup-react/hooks";
import { AVStorageMap, PreviewBlurLevel } from "@av-meetup-react/types";

// Types
export interface BackgroundSettings {
  backgroundBlur: {
    enabled: boolean;
    level: PreviewBlurLevel;
  };
  virtualBackground: {
    virtualBackgroundUrl?: string;
  };
  backgroundType?: {
    backgroundType: "blur" | "virtual" | "none" | undefined;
  };
}

export interface AppearanceSettings {
  brightness: number;
  touchupFilter: {
    enabled: boolean;
    level: "subtle" | "moderate" | "strong";
  };
  skinToneEnhancement: boolean;
  lowLightEnhancement: boolean;
}

interface MirrorContextType {
  // State
  backgroundSettings: BackgroundSettings | null;
  appearanceSettings: AppearanceSettings | null;
  isLoading: boolean;
  error: string | null;
  // Actions
  updateBackgroundSettings: (settings: BackgroundSettings) => Promise<void>;
  updateAppearanceSettings: (settings: AppearanceSettings) => Promise<void>;
  refetchSettings: () => Promise<void>;
}

// Default settings
export const defaultBackgroundSettings: BackgroundSettings = {
  backgroundBlur: { enabled: false, level: "light" },
  virtualBackground: { virtualBackgroundUrl: "none" },
};

export const defaultAppearanceSettings: AppearanceSettings = {
  brightness: 3,
  touchupFilter: { enabled: false, level: "subtle" },
  skinToneEnhancement: false,
  lowLightEnhancement: true,
};

// Create context
const MirrorContext = createContext<MirrorContextType | undefined>(undefined);

// Provider props
interface MirrorProviderProps {
  children: React.ReactNode;
  autoSave?: boolean;
  debounceMs?: number;
}

export const MirrorProvider: React.FC<MirrorProviderProps> = ({
  children,
  autoSave = true,
  debounceMs = 500,
}) => {
  // State
  const [backgroundSettings, setBackgroundSettings] =
    useState<BackgroundSettings | null>(null);
  const [appearanceSettings, setAppearanceSettings] =
    useState<AppearanceSettings | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const userId = "";
  // Fetch initial settings
  const fetchSettings = useCallback(async () => {
    try {
      setIsLoading(true);
      setError(null);

      const response = await settingsApi.getUserSettings(userId);

      if (response.success && response.data) {
        setBackgroundSettings(response.data.background);
        setAppearanceSettings(response.data.appearance);
      } else {
        setBackgroundSettings(defaultBackgroundSettings);
        setAppearanceSettings(defaultAppearanceSettings);
        setError(response.error || "No settings found, using defaults");
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to fetch settings");
      setBackgroundSettings(defaultBackgroundSettings);
      setAppearanceSettings(defaultAppearanceSettings);
    } finally {
      setIsLoading(false);
    }
  }, [userId]);

  // Update background settings
  const updateBackgroundSettings = useCallback(
    async (settings: BackgroundSettings) => {
      try {
        setError(null);
        setBackgroundSettings(settings);

        if (autoSave) {
          const response = await settingsApi.updateBackgroundSettings(
            userId,
            settings,
          );
          if (!response.success) {
            setError(response.error || "Failed to save background settings");
          }
        }
      } catch (err) {
        setError(
          err instanceof Error
            ? err.message
            : "Failed to update background settings",
        );
      }
    },
    [userId, autoSave],
  );

  // Update appearance settings
  const updateAppearanceSettings = useCallback(
    async (settings: AppearanceSettings) => {
      try {
        setError(null);
        setAppearanceSettings(settings);

        if (autoSave) {
          const response = await settingsApi.updateAppearanceSettings(
            userId,
            settings,
          );
          if (!response.success) {
            setError(response.error || "Failed to save appearance settings");
          }
        }
      } catch (err) {
        setError(
          err instanceof Error
            ? err.message
            : "Failed to update appearance settings",
        );
      }
    },
    [userId, autoSave],
  );

  // Create debounced versions of update functions if autoSave is enabled
  const debouncedUpdateBackground = useCallback(
    (settings: BackgroundSettings) => {
      let timeoutId: NodeJS.Timeout;
      return new Promise<void>((resolve) => {
        clearTimeout(timeoutId);
        timeoutId = setTimeout(async () => {
          await updateBackgroundSettings(settings);
          resolve();
        }, debounceMs);
      });
    },
    [updateBackgroundSettings, debounceMs],
  );

  const debouncedUpdateAppearance = useCallback(
    (settings: AppearanceSettings) => {
      let timeoutId: NodeJS.Timeout;
      return new Promise<void>((resolve) => {
        clearTimeout(timeoutId);
        timeoutId = setTimeout(async () => {
          await updateAppearanceSettings(settings);
          resolve();
        }, debounceMs);
      });
    },
    [updateAppearanceSettings, debounceMs],
  );

  // Initial fetch
  useEffect(() => {
    fetchSettings();
  }, [fetchSettings]);

  const value = {
    backgroundSettings,
    appearanceSettings,
    isLoading,
    error,
    updateBackgroundSettings: autoSave
      ? debouncedUpdateBackground
      : updateBackgroundSettings,
    updateAppearanceSettings: autoSave
      ? debouncedUpdateAppearance
      : updateAppearanceSettings,
    refetchSettings: fetchSettings,
  };

  return (
    <MirrorContext.Provider value={value}>{children}</MirrorContext.Provider>
  );
};

// Custom hook to use the mirror context
export const useMirror = () => {
  const context = useContext(MirrorContext);
  if (context === undefined) {
    throw new Error("useMirror must be used within a MirrorProvider");
  }
  return context;
};
