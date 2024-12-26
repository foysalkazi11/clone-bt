"use client";
import React, { createContext, Fragment, useEffect, useState } from "react";
import { NotificationsQuery } from "@type/graphql";
import axios from "library/axios";
import { useUser } from "../../context/Auth.context";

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
    if (
      typeof window !== "undefined" &&
      "serviceWorker" in navigator &&
      "PushManager" in window &&
      Notification.permission === "granted"
    ) {
      registerServiceWorker(tenant, token);
    }
  }, [tenant, token]);

  return <Fragment />;
};

export default PushNotification;

async function registerServiceWorker(tenant: string, token: string) {
  const registration = await navigator.serviceWorker.register("/sw.js", {
    scope: "/",
    updateViaCache: "none",
  });
  const subscription = await registration.pushManager.subscribe({
    userVisibleOnly: true,
    applicationServerKey: process.env.NEXT_PUBLIC_VAPID_KEY,
  });
  await axios.post("http://localhost:8080/api/v1/subscribe", subscription, {
    headers: {
      "Content-Type": "application/json",
      Authorization: token,
      "x-service-tenant": tenant,
    },
  });
}
