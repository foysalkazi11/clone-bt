"use client";
import React, { Fragment, useEffect, useState } from "react";
import { notification } from "library/axios";
import { useUser } from "../../context/Auth.context";
import { useBanner } from "context/Banner.context";

const PushNotification = () => {
  const { token, tenant } = useUser();
  const { addBanner, removeBanner } = useBanner();

  const [serviceWorkerRegistration, setServiceWorkerRegistration] =
    useState<ServiceWorkerRegistration | null>(null);

  // Requesting for push notification permission
  useEffect(() => {
    if (typeof window === "undefined") return;
    if (Notification.permission !== "granted") {
      addBanner({
        variant: "warning",
        id: "push-notification",
        title: "Push Notification",
        description: "Please allow push notification to receive notifications",
        actions: [
          {
            label: "Allow",
            handler: () => {
              Notification.requestPermission().then(() => {
                removeBanner("push-notification");
              });
            },
          },
        ],
      });
    }
    // Because we dont want to depend on addBanner change
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const registerServiceWorker = async () => {
    if (
      typeof window !== "undefined" &&
      "serviceWorker" in navigator &&
      "PushManager" in window
    ) {
      try {
        const registration = await navigator.serviceWorker.register("/sw.js", {
          scope: "/",
          updateViaCache: "none",
        });

        // Wait for the service worker to be ready
        await navigator.serviceWorker.ready;
        setServiceWorkerRegistration(registration);
      } catch (error) {
        console.error("Service Worker registration failed:", error);
      }
    }
  };

  // Subscribe to push notifications
  useEffect(() => {
    const subscribeToPush = async () => {
      if (!serviceWorkerRegistration || !token || !tenant) return;

      try {
        const subscription =
          await serviceWorkerRegistration.pushManager.subscribe({
            userVisibleOnly: true,
            applicationServerKey: process.env.NEXT_PUBLIC_VAPID_KEY,
          });

        const deviceId = getDeviceId();
        await notification.post("/subscribe", subscription, {
          headers: {
            "Content-Type": "application/json",
            Authorization: token,
            "x-service-tenant": tenant,
            "x-service-device-id": deviceId,
          },
        });
      } catch (error: unknown) {
        const isNetworkError =
          typeof error === "object" &&
          error !== null &&
          "code" in error &&
          (error as { code?: string }).code === "ERR_NETWORK";
        if (isNetworkError) {
          console.warn(
            "Push subscription failed (network). Check NEXT_PUBLIC_NOTIFICATION_ENDPOINT and NEXT_PUBLIC_VAPID_KEY.",
          );
        } else {
          console.error("Push subscription failed:", error);
        }
      }
    };

    if (serviceWorkerRegistration && Notification.permission === "granted") {
      subscribeToPush();
    }
  }, [serviceWorkerRegistration, token, tenant]);

  // Initial service worker registration
  useEffect(() => {
    if (Notification?.permission === "granted") {
      registerServiceWorker();
    }
  }, []);

  return <Fragment />;
};

export default PushNotification;

function getDeviceId(): string {
  const navigatorWithUserAgentData = navigator as Navigator & {
    userAgentData?: { platform?: string };
  };

  if (navigatorWithUserAgentData.userAgentData) {
    return (
      navigatorWithUserAgentData.userAgentData.platform || "Unknown Platform"
    );
  }

  return navigator.platform || navigator.userAgent || "Unknown Device";
}

// async function registerServiceWorker(tenant: string, token: string) {
//   try {
//     const registration = await navigator.serviceWorker.register("/sw.js", {
//       scope: "/",
//       updateViaCache: "none",
//     });
//     const subscription = await registration.pushManager.subscribe({
//       userVisibleOnly: true,
//       applicationServerKey: process.env.NEXT_PUBLIC_VAPID_KEY,
//     });
//     const deviceId = getDeviceId();
//     await notification.post("/subscribe", subscription, {
//       headers: {
//         "Content-Type": "application/json",
//         Authorization: token,
//         "x-service-tenant": tenant,
//         "x-service-device-id": deviceId,
//       },
//     });
//   } catch (error) {
//     console.log(error);
//   }
// }
