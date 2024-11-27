import { useUser } from "context/Auth.context";
import { useTenant } from "context/Tenant.context";
import useNavigation from "hooks/useNavigation";
import cookie from "js-cookie";
import { useRouter } from "next/navigation";
import React, { useCallback, useEffect } from "react";
import routes from "routes";

const useNotion = () => {
  const router = useRouter();
  const navigation = useNavigation();

  const onOpenNotion = () => {
    if (typeof window !== "undefined") {
      const width = 600;
      const height = 710;
      const left = (window.innerWidth - width) / 2;
      const top = (window.innerHeight - height) / 2;
      const popupWindow = window.open(
        "https://api.notion.com/v1/oauth/authorize?client_id=115d872b-594c-8071-aebf-0037f1d352cb&response_type=code&owner=user&redirect_uri=http%3A%2F%2Flocalhost%3A3000%2Fintegration%2Fnotion",
        "PopupWindow",
        `width=${width},height=${height},left=${left},top=${top}`,
      );

      if (popupWindow) {
        window.addEventListener("message", handlePopupMessage);
      }
    }
  };

  const handlePopupMessage = useCallback(
    (event: MessageEvent) => {
      const expectedOrigin = window.location.origin;
      if (event.origin === expectedOrigin) {
        const { type, success, data, error } = event.data as FrameMessage;
        if (!success) return console.log(error.message);
        if (type === "Notion") {
          // localStorage.setItem("notion_token", data.token);
          cookie.set("notion_token", data?.accountId || "", {
            sameSite: "strict",
          });

          router.push(
            navigation.toSpace({
              page: routes.library.apps,
              extension: ["notion", "configure"],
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

  return onOpenNotion;
};

export default useNotion;
