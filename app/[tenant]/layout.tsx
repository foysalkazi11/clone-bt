import {
  GET_ENTITIES_META_INFO_GLOBAL,
  GET_TENANT_INFO,
  GET_TENANT_META_INFO,
} from "@graphql/tenant.graphql";
import NotificationProvider from "context/Notification.context";
import TenantProvider from "context/Tenant.context";
import ThemeProvider from "context/Theme.context";
import { getClient } from "library/apollo/server";
import { Metadata, ResolvingMetadata } from "next";
import React, { Fragment } from "react";
import MeetupContextProvider from "context/Meetup.context";
import PushNotification from "@atomic/atoms/PushNotification.component";
import NotificationsProvider from "context/Notifications.Context";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import UserRoleAccessProvider from "context/UserRoleAccess.context";
import {
  GetEntitiesMetaInfoGlobalInput,
  GetEntitiesMetaInfoGlobalQuery,
} from "@type/graphql";
import { createDynamicMetadata } from "utils/createMetadata";

interface TenantLayoutProps {
  params: Promise<{ tenant: string }>;
  children: React.ReactNode;
  header: React.ReactNode;
}

const TenantLayout = async ({
  children,
  header,
  params,
}: TenantLayoutProps) => {
  const { tenant } = await params;
  if (!tenant) return <></>;

  // Event landing pages are public — render without tenant providers if needed
  const headersList = await headers();
  const pathname = headersList.get("Pathname") || "";
  const isEventRoute = /^\/[^/]+\/event\//.test(pathname);

  const client = await getClient();
  const Meetup = process.env.NEXT_PUBLIC_MEETUP_BUGS_FIX
    ? Fragment
    : MeetupContextProvider;
  let result = null;

  if (tenant && tenant !== "_next" && tenant !== "favicon.ico") {
    try {
      const { data } = await client.query({
        query: GET_TENANT_INFO,
        variables: {
          tenantId: tenant,
        },
      });
      result = data.getATenantByTenantIdGlobal;
    } catch (error) {
      console.error("Error fetching tenant data:");
      // Event routes can render without tenant data (public pages)
      if (isEventRoute) {
        return <main>{children}</main>;
      }
      redirect("/"); // Redirect to an error page
      // return;
    }
  }

  if (!result) {
    if (isEventRoute) {
      return <main>{children}</main>;
    }
    return <div>Error: Tenant data not found</div>;
  }

  console.log("result", result); // re-deploy test

  return (
    <Fragment>
      <TenantProvider slug={tenant} tenant={result}>
        <UserRoleAccessProvider>
          {/* <PageAccessProvider> */}
          <ThemeProvider>
            <PushNotification />
            <NotificationsProvider>
              <NotificationProvider>
                <Meetup>
                  {header}
                  {children}
                </Meetup>
              </NotificationProvider>
            </NotificationsProvider>
          </ThemeProvider>
          {/* </PageAccessProvider> */}
        </UserRoleAccessProvider>
      </TenantProvider>
    </Fragment>
  );
};

export default TenantLayout;

export async function generateMetadata(
  props: TenantLayoutProps,
  parent: ResolvingMetadata,
): Promise<Metadata> {
  return await createDynamicMetadata({ params: props.params, searchParams: undefined }, parent);
}
