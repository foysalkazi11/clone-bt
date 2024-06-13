"use client";
import React, { useCallback, useEffect } from "react";
import "aws-amplify/auth/enable-oauth-listener";
import { useRouter } from "next/navigation";
import { fetchAuthSession } from "aws-amplify/auth";
import { CREATE_USER } from "@graphql/user.graphql";
import { useMutation } from "@apollo/client";
import { headers } from "next/headers";

const LandingPage = () => {
  const [createUser] = useMutation(CREATE_USER);

  const sessionHandler = useCallback(async () => {
    const tenant = sessionStorage.getItem("oauth_tenant");
    if (!tenant) return;

    const session = await fetchAuthSession();
    if (!session) return;

    console.log(session);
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
    // window.location.reload();
    // window.location.replace(`/${tenant}`);
  }, [createUser]);

  useEffect(() => {
    sessionHandler();
  }, [sessionHandler]);
  return <div>Landing Page for Bigtopa</div>;
};

export default LandingPage;
