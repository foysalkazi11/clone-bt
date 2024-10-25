import { useUser } from "context/Auth.context";
import { useTenant } from "context/Tenant.context";
import useNavigation from "hooks/useNavigation";
import axios from "library/axios";
import { useRouter } from "next/navigation";
import React, { useCallback, useEffect } from "react";
import routes from "routes";

const useGoogleDrive = () => {
  const { token } = useUser();
  const { slug: tenant } = useTenant();

  const router = useRouter();
  const navigation = useNavigation();

  const onOpenDrive = async () => {
    const response = await axios.get("/google-drive/auth/url", {
      headers: {
        Authorization: token,
        Tenant: tenant,
      },
    });
    const url = response.data.authUrl;

    if (typeof window !== "undefined") {
      const width = 600;
      const height = 800;

      // Calculate the position for centering the popup
      const left = (screen.width - width) / 2;
      const top = (screen.height - height) / 2;

      // Construct the window features string
      const features = `width=${width},height=${height},top=${top},left=${left}`;

      const title = "Google Drive";
      const popupWindow = window.open(url, title, features);

      if (popupWindow) {
        window.addEventListener("message", handlePopupMessage);
        popupWindow.onload = function () {
          // Access the document of the new window
          let body = popupWindow.document.body;

          // Get the size of the content
          let contentWidth = body.scrollWidth;
          let contentHeight = body.scrollHeight;

          // Resize the window based on content size
          popupWindow.resizeTo(contentWidth, contentHeight);
        };
      }
    }
  };

  const handlePopupMessage = useCallback(
    (event: MessageEvent) => {
      const expectedOrigin = window.location.origin;
      if (event.origin === expectedOrigin) {
        const { type, success, data, error } = event.data as FrameMessage;
        if (!success) return console.log(error.message);
        if (type === "Google_Drive") {
          localStorage.setItem("drive_token", data.token);
          router.push(
            navigation.toSpace({
              page: routes.library.apps,
              extension: ["google-drive", "configure"],
            }),
          );
        }
      } else {
        console.error("Origin mismatch: Ignoring message");
      }
    },
    [navigation, router],
  );

  useEffect(() => {
    return () => {
      window.removeEventListener("message", handlePopupMessage);
    };
  }, [handlePopupMessage]);

  return onOpenDrive;
};

export default useGoogleDrive;
