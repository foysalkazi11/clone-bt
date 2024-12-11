"use client";
import React, { useCallback, useEffect } from "react";
import "aws-amplify/auth/enable-oauth-listener";
import { fetchAuthSession } from "aws-amplify/auth";
import { CREATE_USER } from "@graphql/user.graphql";
import { useMutation } from "@apollo/client";
import AvatarGrid from "@atomic/atoms/Avatar/AvatarGrid.component";
import { ChatFragment } from "@type/graphql";
import pushNotification from "utils/ui/pushNotification";

const LandingPage = () => {
  const [createUser] = useMutation(CREATE_USER);

  const sessionHandler = useCallback(async () => {
    const tenant = sessionStorage.getItem("oauth_tenant");
    if (!tenant) return;

    const session = await fetchAuthSession();
    if (!session) return;

    const payload = session?.tokens?.idToken?.payload;
    if (!Boolean(payload?.["custom:userInfo"])) {
      const email = payload?.email as string;

      await createUser({
        variables: {
          input: {
            email,
            tenantId: tenant,
          },
        },
        context: {
          headers: {
            Authorization: session.tokens?.idToken?.toString(),
            Tenant_id: tenant,
          },
        },
      });

      await fetchAuthSession({ forceRefresh: true });
    }
    window.location.reload();
    window.location.replace(`/${tenant}`);
  }, [createUser]);

  useEffect(() => {
    sessionHandler();
  }, [sessionHandler]);

  return (
    <div>
      <button
        onClick={() => {
          alert("Hello World");
          if (Notification.permission === "granted") {
            new Notification("Hello!", {
              body: "This is a notification.",
              icon: "/icon.png",
            });
          }
        }}
        style={{
          margin: "200px auto",
          display: "block",
          width: "200px",
          background: "salmon",
          padding: 10,
          color: "white",
        }}
      >
        Click Me
      </button>
    </div>
  );
};

export default LandingPage;
