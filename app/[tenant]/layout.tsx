import { GET_TENANT_INFO, GET_TENANT_META_INFO } from "@graphql/tenant.graphql";
import NotificationProvider from "context/Notification.context";
import TenantProvider from "context/Tenant.context";
import ThemeProvider from "context/Theme.context";
import { getClient } from "library/apollo/server";
import { Metadata, ResolvingMetadata } from "next";
import React, { Fragment } from "react";
import MeetupContextProvider from "context/Meetup.context";
import PushNotification from "@atomic/atoms/PushNotification.component";
import NotificationsProvider from "context/Notifications.Context";
import BannerProvider from "context/Banner.context";
import Call from "@atomic/organism/Alert/Call.component";
interface TenantLayoutProps {
  params: {
    tenant: string;
  };
  children: React.ReactNode;
  header: React.ReactNode;
}

const TenantLayout = async ({
  children,
  header,
  params,
}: TenantLayoutProps) => {
  const { tenant } = params;
  if (!tenant) return <></>;

  const client = getClient();
  const { data } = await client.query({
    query: GET_TENANT_INFO,
    variables: {
      tenantId: tenant,
    },
  });

  const result = data.getATenantByTenantIdGlobal;

  return (
    <Fragment>
      <TenantProvider slug={tenant} tenant={result}>
        <ThemeProvider>
          <PushNotification />
          <NotificationsProvider>
            <NotificationProvider>
              {/* <Call /> */}
              <MeetupContextProvider>
                {header}
                {children}
              </MeetupContextProvider>
            </NotificationProvider>
          </NotificationsProvider>
        </ThemeProvider>
      </TenantProvider>
    </Fragment>
  );
};

export default TenantLayout;

export async function generateMetadata(
  { params, searchParams }: PageProps,
  parent: ResolvingMetadata,
): Promise<Metadata> {
  // read route params
  const { tenant } = params;
  if (!tenant) return {};

  // fetch data
  const client = getClient();
  const { data } = await client.query({
    query: GET_TENANT_META_INFO,
    variables: {
      tenantId: tenant,
    },
  });

  // optionally access and extend (rather than replace) parent metadata
  const previousImages = (await parent).openGraph?.images || [];
  const metaData = data.getATenantByTenantIdGlobal;
  const url = `${process.env.NEXT_PUBLIC_HOSTING_DOMAIN}/${tenant}`;
  return {
    title: metaData.tenantName,
    description: metaData.description,
    icons: metaData.logo,
    openGraph: {
      type: "website",
      url,
      title: metaData.tenantName! || "",
      description: metaData.description! || "",

      images: [metaData.logo!, ...previousImages],
    },
    twitter: {
      card: "summary_large_image",
      site: url,
      creator: "@bigtopa",
      title: metaData.tenantName! || "",
      description: metaData.description! || "",
      images: [metaData.logo!, ...previousImages],
    },
  };
}
