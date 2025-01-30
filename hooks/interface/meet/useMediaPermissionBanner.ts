import { useCallback, useEffect, useRef, useState } from "react";
import { useMediaDevicesPermissions } from "@av-meetup-react/hooks/useMediaDevicesPermissions";
import { useBanner } from "context/Banner.context";

export const useMediaPermissionBanner = () => {
  const { cameraPermissionState, microphonePermissionState } =
    useMediaDevicesPermissions();
  const { addBanner, removeBanner } = useBanner();
  const [isMediaGranted, setIsMediaGranted] = useState(true);

  //   const prevCameraState = useRef(cameraPermissionState);
  //   const prevMicrophoneState = useRef(microphonePermissionState);

  useEffect(() => {
    // Then check if permissions changed to granted from a different state
    if (
      !isMediaGranted &&
      cameraPermissionState === "granted" &&
      microphonePermissionState === "granted"
    ) {
      removeBanner("media-permissions");
      removeBanner("media-permissions-error");
      removeBanner("safari-settings-help");
      setIsMediaGranted(true);

      //Show native reload prompt
      window?.addEventListener("beforeunload", (e: BeforeUnloadEvent) => {
        e.preventDefault();
        (e as any).returnValue =
          "Changes you made may not be saved. Reload now?";
      });
      window?.location?.reload();
    }
  }, [
    cameraPermissionState,
    isMediaGranted,
    microphonePermissionState,
    removeBanner,
  ]);

  console.log({
    cameraPermissionState,
    microphonePermissionState,
  });

  const getBrowserSettingsURL = () => {
    const isFirefox = navigator.userAgent.indexOf("Firefox") !== -1;
    const isEdge = navigator.userAgent.indexOf("Edg") !== -1;
    const isOpera = navigator.userAgent.indexOf("OPR") !== -1;
    const isSafari =
      navigator.userAgent.indexOf("Safari") !== -1 &&
      navigator.userAgent.indexOf("Chrome") === -1;

    if (isFirefox) return "about:preferences#privacy";
    if (isEdge) return "edge://settings/content/camera";
    if (isOpera) return "opera://settings/content/camera";
    if (isSafari) return "chrome://settings"; // For Safari instructions
    return "chrome://settings/content/camera"; // Default to Chrome
  };

  const openBrowserSettings = useCallback(() => {
    const settingsURL = getBrowserSettingsURL();

    if (settingsURL === "chrome://settings") {
      addBanner({
        variant: "warning",
        id: "safari-settings-help",
        title: "Browser Settings",
        description:
          "To enable camera and microphone: Open Safari Preferences > Websites > Camera/Microphone",
        actions: [
          { label: "OK", handler: () => removeBanner("safari-settings-help") },
        ],
      });
      return;
    }

    window.open(settingsURL);
  }, [addBanner, removeBanner]);

  const checkAndRequestPermissions = useCallback(() => {
    if (
      cameraPermissionState === "denied" ||
      microphonePermissionState === "denied"
    ) {
      setIsMediaGranted(false);
      addBanner({
        variant: "error",
        id: "media-permissions",
        title: "Camera and Microphone Access Required",
        description:
          "Please enable camera and microphone access in your browser settings to join the meetup",
        actions: [{ label: "Open Settings", handler: openBrowserSettings }],
      });
    }
    if (
      cameraPermissionState === "prompt" ||
      microphonePermissionState === "prompt"
    ) {
      setIsMediaGranted(false);
      addBanner({
        variant: "warning",
        id: "media-permissions",
        title: "Camera and Microphone Access",
        description:
          "Please allow access to your camera and microphone to join the meetup",
        actions: [
          {
            label: "Allow",
            handler: () => {
              navigator.mediaDevices
                .getUserMedia({
                  video: cameraPermissionState === "prompt",
                  audio: microphonePermissionState === "prompt",
                })
                .then(() => removeBanner("media-permissions"))
                .catch(() => {
                  addBanner({
                    variant: "error",
                    id: "media-permissions-error",
                    title: "Permission Denied",
                    description:
                      "Please enable camera and microphone access in your browser settings",
                    actions: [
                      { label: "Open Settings", handler: openBrowserSettings },
                    ],
                  });
                });
            },
          },
        ],
      });
    }
  }, [
    cameraPermissionState,
    microphonePermissionState,
    addBanner,
    removeBanner,
    openBrowserSettings,
  ]);

  return { checkAndRequestPermissions };
};
