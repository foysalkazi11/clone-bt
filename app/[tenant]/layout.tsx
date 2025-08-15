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
import { redirect } from "next/navigation";
import UserRoleAccessProvider from "context/UserRoleAccess.context";
import {
  GetEntitiesMetaInfoGlobalInput,
  GetEntitiesMetaInfoGlobalQuery,
} from "@type/graphql";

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
  { params, searchParams }: PageProps,
  parent: ResolvingMetadata,
): Promise<Metadata> {
  // read route params
  const { tenant, space, room, meetup } = params;
  const isRoom = room !== "room";
  const isMeetup = meetup ? meetup !== "meetup" : false;
  if (!tenant) return {};

  // fetch data
  const client = getClient();

  let metaData:
    | GetEntitiesMetaInfoGlobalQuery["getEntitiesMetaInfoGlobal"]
    | null = null;

  console.log("Loading Tenant 2", tenant);
  if (tenant && tenant !== "_next" && tenant !== "favicon.ico") {
    console.log("Found Tenant 2", tenant);
    const input: GetEntitiesMetaInfoGlobalInput = {
      tenantId: tenant,
    };
    if (space) {
      input.spaceId = space;
    }
    if (isRoom) {
      input.roomId = room;
    }
    if (isMeetup) {
      input.meetId = meetup;
    }
    try {
      const { data } = await client.query({
        query: GET_ENTITIES_META_INFO_GLOBAL,
        variables: {
          input,
        },
      });
      metaData = data.getEntitiesMetaInfoGlobal;
    } catch (error) {
      console.error("Error fetching tenant data:");
    }
  }

  if (!metaData) {
    return {};
  }
  const tenantInfo = metaData.tenantInfo;
  const spaceInfo = metaData.spaceInfo;
  const roomInfo = metaData.roomInfo;
  const meetInfo = metaData.meetInfo;

  // optionally access and extend (rather than replace) parent metadata
  const previousImages = (await parent).openGraph?.images || [];
  const url = `${process.env.NEXT_PUBLIC_HOSTING_DOMAIN}/${tenant}`;
  // Base tenant information - always preserved
  const APP_NAME = tenantInfo?.tenantName || "BigTopa";
  const TENANT_NAME = tenantInfo?.tenantName || "BigTopa";
  const TENANT_DESCRIPTION =
    tenantInfo?.description || "Virtual space and meetup";

  // Dynamic content based on current page context
  let APP_DEFAULT_TITLE = TENANT_NAME; // 2nd row: defaults to tenant name
  let APP_DESCRIPTION = TENANT_DESCRIPTION; // 3rd row: defaults to tenant description
  let APP_TITLE_TEMPLATE = TENANT_NAME; // For template usage

  // Images
  let APP_IMAGE = tenantInfo?.hubCover || tenantInfo?.banner || "";
  const TENANT_IMAGE = tenantInfo?.hubCover || tenantInfo?.banner || "";
  const SPACE_IMAGE = spaceInfo?.discoveryImage || "";
  const ROOM_IMAGE = roomInfo?.discoveryImage || "";
  const APP_LOGO = tenantInfo?.logo || "";

  // Override content based on current context (meetup > room > space)
  if (meetInfo) {
    APP_DEFAULT_TITLE = meetInfo?.name || TENANT_NAME;
    APP_DESCRIPTION = meetInfo?.description || TENANT_DESCRIPTION;
    APP_TITLE_TEMPLATE = TENANT_NAME; // Keep tenant name for template
  } else if (roomInfo) {
    APP_DEFAULT_TITLE = roomInfo?.name || TENANT_NAME;
    APP_DESCRIPTION = roomInfo?.description || TENANT_DESCRIPTION;
    APP_TITLE_TEMPLATE = TENANT_NAME; // Keep tenant name for template
    APP_IMAGE = ROOM_IMAGE || SPACE_IMAGE || TENANT_IMAGE || "";
  } else if (spaceInfo) {
    APP_DEFAULT_TITLE = spaceInfo?.name || TENANT_NAME;
    APP_DESCRIPTION = spaceInfo?.description || TENANT_DESCRIPTION;
    APP_TITLE_TEMPLATE = TENANT_NAME; // Keep tenant name for template
    APP_IMAGE = SPACE_IMAGE || TENANT_IMAGE || "";
  }

  return {
    applicationName: APP_NAME, // 1st row: Application name (tenant name)
    title: {
      default: APP_DEFAULT_TITLE, // 2nd row: Page/content title
      template: `%s | ${APP_TITLE_TEMPLATE}`, // Template for nested pages
    },
    description: APP_DESCRIPTION, // 3rd row: Description
    icons: APP_LOGO,
    manifest: "/manifest.json",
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
      siteName: APP_NAME, // 1st row: Logo + Tenant name
      title: {
        default: APP_DEFAULT_TITLE, // 2nd row: Content title
        template: `%s | ${APP_TITLE_TEMPLATE}`,
      },
      description: APP_DESCRIPTION, // 3rd row: Description
      images: APP_IMAGE ? [APP_IMAGE, ...previousImages] : previousImages,
      url,
    },
    twitter: {
      card: "summary_large_image",
      title: {
        default: APP_DEFAULT_TITLE, // 2nd row: Content title
        template: `%s | ${APP_TITLE_TEMPLATE}`,
      },
      description: APP_DESCRIPTION, // 3rd row: Description
      images: APP_IMAGE ? [APP_IMAGE, ...previousImages] : previousImages,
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
