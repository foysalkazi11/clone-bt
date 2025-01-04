import { useMutation } from "@apollo/client";
import {
  GET_ALL_INSTALLED_APPS,
  GET_RECOMMENDED_APPS,
  MODIFY_INSTALLED_APP,
} from "@graphql/apps.graphql";
import { ApplicationFragment } from "@type/graphql";
import { useUser } from "context/Auth.context";
import { useSpace } from "context/Space.context";
import { useTenant } from "context/Tenant.context";
import useNavigation from "hooks/useNavigation";
import { addons } from "library/axios";
import { useParams, useRouter } from "next/navigation";
import React, { useCallback, useEffect } from "react";
import routes from "routes";

const useInstallApps = (onInstall?: (app: Account) => void) => {
  const { id } = useSpace();
  const { token } = useUser();
  const { tenant } = useParams<Params>();

  const router = useRouter();
  const navigation = useNavigation();
  const [installApp] = useMutation(MODIFY_INSTALLED_APP, {
    refetchQueries: [GET_ALL_INSTALLED_APPS, GET_RECOMMENDED_APPS],
  });

  const onInstallApp = async (app: {
    id: string;
    name: string;
    slug: string;
  }) => {
    const response = await addons.get(`/${app.slug}/auth/url`, {
      headers: {
        Authorization: token,
        Tenant: tenant,
      },
    });
    const url = response.data.data.url;

    if (typeof window !== "undefined") {
      const width = 600;
      const height = 800;

      // Calculate the position for centering the popup
      const left = (screen.width - width) / 2;
      const top = (screen.height - height) / 2;

      // Construct the window features string
      const features = `width=${width},height=${height},top=${top},left=${left}`;

      if (app.id) {
        sessionStorage.setItem("appTenantId", tenant);
        sessionStorage.setItem("appSettingId", app.id);
      }

      const title = app.name;
      const popupWindow = window.open(url, title, features);

      if (popupWindow) {
        popupWindow.onload = function () {
          // Access the document of the new window
          let body = popupWindow.document.body;

          // Get the size of the content
          let contentWidth = body.scrollWidth;
          let contentHeight = body.scrollHeight;

          // Resize the window based on content size
          popupWindow.resizeTo(contentWidth, contentHeight);
        };

        window.addEventListener("message", handlePopupMessage);
      }
    }
  };

  const handlePopupMessage = useCallback(
    async (event: MessageEvent) => {
      const expectedOrigin = window.location.origin;
      if (event.origin === expectedOrigin) {
        const { type, success, data, error } = event.data as FrameMessage;
        if (!success) return console.log(error.message);
        if (onInstall && data) {
          return onInstall(data);
        }
        const appId = sessionStorage.getItem("appSettingId");
        if (!appId) return;
        await installApp({
          variables: {
            input: {
              spaceId: id,
              appSettingId: appId,
              data: {
                isInstalled: true,
                isTurnedOn: true,
                isAuthenticated: true,
              },
            },
          },
        })
          .then((res) => {
            if (!res.data) return;
            const { slug } = res.data.updateAnApplicationSettingForUser.appId;
            router.push(
              navigation.toSpace({
                page: routes.library.apps,
                extension: [slug, "configure"],
              }),
            );
          })
          .finally(() => {
            sessionStorage.removeItem("appSettingId");
          });
      } else {
        console.error("Origin mismatch: Ignoring message");
      }
    },
    [id, installApp, navigation, onInstall, router],
  );

  useEffect(() => {
    return () => {
      window.removeEventListener("message", handlePopupMessage);
    };
  }, [handlePopupMessage]);

  return onInstallApp;
};

export default useInstallApps;
