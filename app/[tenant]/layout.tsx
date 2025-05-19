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
import { redirect } from "next/navigation";
import UserRoleAccessProvider from "context/UserRoleAccess.context";
import { PageAccessProvider } from "context/PageAccess.context";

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
  const Meetup = process.env.NEXT_PUBLIC_MEETUP_BUGS_FIX
    ? Fragment
    : MeetupContextProvider;
  let result = null;

  console.log("Loading Tenant", tenant);
  if (tenant && tenant !== "_next" && tenant !== "favicon.ico") {
    console.log("Found Tenant", tenant);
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
      redirect("/"); // Redirect to an error page
      // return;
    }
  }

  if (!result) {
    return <div>Error: Tenant data not found</div>;
  }

  return (
    <Fragment>
      <TenantProvider slug={tenant} tenant={result}>
        <UserRoleAccessProvider>
          <PageAccessProvider>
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
          </PageAccessProvider>
        </UserRoleAccessProvider>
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

  let metaData = null;

  console.log("Loading Tenant 2", tenant);
  if (tenant && tenant !== "_next" && tenant !== "favicon.ico") {
    console.log("Found Tenant 2", tenant);
    try {
      const { data } = await client.query({
        query: GET_TENANT_META_INFO,
        variables: {
          tenantId: tenant,
        },
      });
      metaData = data.getATenantByTenantIdGlobal;
    } catch (error) {
      console.error("Error fetching tenant data:");
    }
  }

  if (!metaData) {
    return {};
  }

  // optionally access and extend (rather than replace) parent metadata
  const previousImages = (await parent).openGraph?.images || [];
  const url = `${process.env.NEXT_PUBLIC_HOSTING_DOMAIN}/${tenant}`;

  const APP_NAME = tenant || "BigTopa";
  const APP_DEFAULT_TITLE = metaData?.tenantName || "";
  const APP_TITLE_TEMPLATE = metaData?.description || "";
  const APP_DESCRIPTION = metaData?.description || "";

  return {
    applicationName: APP_NAME,
    title: {
      default: `${APP_DEFAULT_TITLE} | ${APP_DESCRIPTION}`,
      template: `%s | ${APP_TITLE_TEMPLATE}`,
    },
    description: APP_DESCRIPTION,
    icons: metaData.logo,
    appleWebApp: {
      capable: true,
      statusBarStyle: "default",
      title: APP_DEFAULT_TITLE,
    },
    formatDetection: {
      telephone: false,
    },
    openGraph: {
      type: "website",
      siteName: APP_NAME,
      title: {
        default: APP_DEFAULT_TITLE,
        template: `%s | ${APP_TITLE_TEMPLATE}`,
      },
      description: APP_DESCRIPTION,
      images: [metaData.logo!, ...previousImages],
      url,
    },
    twitter: {
      card: "summary",
      title: {
        default: APP_DEFAULT_TITLE,
        template: `%s | ${APP_TITLE_TEMPLATE}`,
      },
      description: APP_DESCRIPTION,
      images: [metaData.logo!, ...previousImages],
      site: url,
    },
  };

  // return {
  //   title: metaData.tenantName,
  //   description: metaData.description,
  //   icons: metaData.logo,
  //   openGraph: {
  //     type: "website",
  //     url,
  //     title: metaData.tenantName! || "",
  //     description: metaData.description! || "",

  //     images: [metaData.logo!, ...previousImages],
  //   },
  //   twitter: {
  //     card: "summary_large_image",
  //     site: url,
  //     creator: "@bigtopa",
  //     title: metaData.tenantName! || "",
  //     description: metaData.description! || "",
  //     images: [metaData.logo!, ...previousImages],
  //   },
  // };
}
