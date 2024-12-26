"use client";
import React, { createContext, Fragment, useEffect, useState } from "react";
import { NotificationsQuery } from "@type/graphql";
import axios from "library/axios";
import { useUser } from "context/Auth.context";

const PushNotification = () => {
  const { token, tenant } = useUser();
  const [subscription, setSubscription] = useState<PushSubscription | null>(
    null,
  );

  // Requesting for push notification permission
  // useEffect(() => {
  //   if (
  //     typeof window !== "undefined" &&
  //     "Notification" in window &&
  //     Notification.permission === "default"
  //   ) {
  //     Notification.requestPermission();
  //   }
  // }, []);

  useEffect(() => {
    if ("serviceWorker" in navigator && "PushManager" in window) {
      registerServiceWorker();
    }
  }, []);

  async function registerServiceWorker() {
    const registration = await navigator.serviceWorker.register("/sw.js", {
      scope: "/",
      updateViaCache: "none",
    });
    const subscription = await registration.pushManager.getSubscription();
    setSubscription(subscription);
  }

  async function subscribeToPush() {
    const registration = await navigator.serviceWorker.ready;
    const subscription = await registration.pushManager.subscribe({
      userVisibleOnly: true,
      applicationServerKey: urlBase64ToUint8Array(
        process.env.NEXT_PUBLIC_VAPID_KEY!,
      ),
    });
    setSubscription(subscription);
    // const serializedSub = JSON.parse(JSON.stringify(sub));
    await axios.post("http://localhost:8080/api/v1/subscribe", subscription, {
      headers: {
        "Content-Type": "application/json",
        Authorization: token,
        "x-service-tenant": tenant,
      },
    });
  }

  return <Fragment />;
};

export default PushNotification;

// async function registerServiceWorker(tenant: string, token: string) {
//   const registration = await navigator.serviceWorker.register("/sw.js", {
//     scope: "/",
//     updateViaCache: "none",
//   });
//   const subscription = await registration.pushManager.subscribe({
//     userVisibleOnly: true,
//     applicationServerKey: process.env.NEXT_PUBLIC_VAPID_KEY,
//   });
//   await axios.post("http://localhost:8080/api/v1/subscribe", subscription, {
//     headers: {
//       "Content-Type": "application/json",
//       Authorization: token,
//       "x-service-tenant": tenant,
//     },
//   });
// }

function urlBase64ToUint8Array(base64String: string) {
  const padding = "=".repeat((4 - (base64String.length % 4)) % 4);
  const base64 = (base64String + padding).replace(/-/g, "+").replace(/_/g, "/");

  const rawData = window.atob(base64);
  const outputArray = new Uint8Array(rawData.length);

  for (let i = 0; i < rawData.length; ++i) {
    outputArray[i] = rawData.charCodeAt(i);
  }
  return outputArray;
}
