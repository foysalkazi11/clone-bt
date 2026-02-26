import { GET_ENTITIES_META_INFO_GLOBAL } from "@graphql/tenant.graphql";
import {
  GetEntitiesMetaInfoGlobalQuery,
  GetEntitiesMetaInfoGlobalInput,
} from "@type/graphql";
import { getClient } from "library/apollo/server";
import { Metadata, ResolvingMetadata } from "next";

interface MetadataConfig {
  title?: string;
  description?: string;
  templateTitle?: string;
}

export const createMetadata = (config?: MetadataConfig): Metadata => {
  const APP_NAME = "BigTopa";
  const APP_DEFAULT_TITLE = config?.title || "BigTopa";
  const APP_TITLE_TEMPLATE = config?.templateTitle || "BigTopa";
  const APP_DESCRIPTION = config?.description || "Virtual space and meetup";

  return {
    applicationName: APP_NAME,
    title: APP_DEFAULT_TITLE,
    // title: {
    //   default: `${APP_DEFAULT_TITLE} | ${APP_DESCRIPTION}`,
    //   template: `%s`,
    // },
    description: APP_DESCRIPTION,
    manifest: "/manifest.json",
    icons: [
      { rel: "apple-touch-icon", url: "/icons/apple-icon.png" },
      { rel: "icon", url: "/icons/favicon.ico" },
    ],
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
      title: APP_DEFAULT_TITLE,
      // title: {
      //   default: APP_DEFAULT_TITLE,
      //   template: `%s | ${APP_TITLE_TEMPLATE}`,
      // },
      description: APP_DESCRIPTION,
    },
    twitter: {
      card: "summary",
      title: APP_DEFAULT_TITLE,
      // title: {
      //   default: APP_DEFAULT_TITLE,
      //   template: `%s | ${APP_TITLE_TEMPLATE}`,
      // },
      description: APP_DESCRIPTION,
    },
  };
};

export const createDynamicMetadata = async (
  { params, searchParams }: AppPageProps,
  parent: ResolvingMetadata,
): Promise<Metadata> => {
  const resolvedParams = params != null ? await params : ({} as Params);
  const resolvedSearchParams =
    searchParams != null ? await searchParams : {};
  const { tenant, space, room, meetup } = resolvedParams;
  const isRoom = room ? room !== "room" : false;
  const isMeetup = meetup ? meetup !== "meetup" : false;
  // console.log("params", {
  //   params,
  //   tenant,
  //   space,
  //   room,
  //   meetup,
  //   isRoom,
  //   isMeetup,
  // });
  if (!tenant) return {};

  const client = await getClient();

  let metaData:
    | GetEntitiesMetaInfoGlobalQuery["getEntitiesMetaInfoGlobal"]
    | null = null;

  if (tenant && tenant !== "_next" && tenant !== "favicon.ico") {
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

  //console.log("metaData", metaData);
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
  const ROOM_NAME = roomInfo?.name;
  const SPACE_NAME = spaceInfo?.name;
  const MEET_NAME = meetInfo?.name;

  const TENANT_DESCRIPTION =
    tenantInfo?.description || "Virtual space and meetup";
  const SPACE_DESCRIPTION = spaceInfo?.description;
  const ROOM_DESCRIPTION = roomInfo?.description;
  const MEET_DESCRIPTION = meetInfo?.description;

  // Dynamic content based on current page context
  let APP_DEFAULT_TITLE = TENANT_NAME; // 2nd row: defaults to tenant name
  let APP_DESCRIPTION = TENANT_DESCRIPTION; // 3rd row: defaults to tenant description
  let APP_TITLE_TEMPLATE = TENANT_NAME; // For template usage

  // Images
  let APP_IMAGE = tenantInfo?.banner || tenantInfo?.hubCover || "";
  const TENANT_IMAGE = tenantInfo?.banner || tenantInfo?.hubCover || "";
  const SPACE_IMAGE = spaceInfo?.discoveryImage || "";
  const ROOM_IMAGE = roomInfo?.discoveryImage || "";
  const APP_LOGO = tenantInfo?.logo || "";

  APP_DEFAULT_TITLE =
    MEET_NAME || ROOM_NAME || SPACE_NAME || TENANT_NAME || "BigTopa";
  APP_TITLE_TEMPLATE =
    MEET_NAME || ROOM_NAME || SPACE_NAME || TENANT_NAME || "BigTopa";
  APP_DESCRIPTION =
    MEET_DESCRIPTION ||
    ROOM_DESCRIPTION ||
    SPACE_DESCRIPTION ||
    TENANT_DESCRIPTION ||
    "Virtual space and meetup";
  APP_IMAGE = ROOM_IMAGE || SPACE_IMAGE || TENANT_IMAGE || "";
  // console.log("APP_DEFAULT_TITLE", APP_DEFAULT_TITLE);
  // console.log("APP_TITLE_TEMPLATE", APP_TITLE_TEMPLATE);
  // console.log("APP_DESCRIPTION", APP_DESCRIPTION);
  // console.log("APP_IMAGE", APP_IMAGE);
  // console.log("APP_LOGO", APP_LOGO);

  // Override content based on current context (meetup > room > space)
  // if (meetInfo) {
  //   APP_DEFAULT_TITLE = meetInfo?.name || TENANT_NAME;
  //   APP_DESCRIPTION = meetInfo?.description || TENANT_DESCRIPTION;
  //   APP_TITLE_TEMPLATE = TENANT_NAME; // Keep tenant name for template
  // } else if (roomInfo) {
  //   APP_DEFAULT_TITLE = roomInfo?.name || TENANT_NAME;
  //   APP_DESCRIPTION = roomInfo?.description || TENANT_DESCRIPTION;
  //   APP_TITLE_TEMPLATE = TENANT_NAME; // Keep tenant name for template
  //   APP_IMAGE = ROOM_IMAGE || SPACE_IMAGE || TENANT_IMAGE || "";
  // } else if (spaceInfo) {
  //   APP_DEFAULT_TITLE = spaceInfo?.name || TENANT_NAME;
  //   APP_DESCRIPTION = spaceInfo?.description || TENANT_DESCRIPTION;
  //   APP_TITLE_TEMPLATE = TENANT_NAME; // Keep tenant name for template
  //   APP_IMAGE = SPACE_IMAGE || TENANT_IMAGE || "";
  // }

  return {
    applicationName: APP_NAME, // 1st row: Application name (tenant name)
    title: APP_DEFAULT_TITLE,
    // title: {
    //   default: APP_DEFAULT_TITLE, // 2nd row: Page/content title
    //   template: `%s | ${APP_TITLE_TEMPLATE}`, // Template for nested pages
    // },
    description: APP_DESCRIPTION, // 3rd row: Description
    icons: APP_LOGO,
    manifest: "/manifest.json",
    // icons: [
    //   { rel: "apple-touch-icon", url: "/icons/apple-icon.png" },
    //   { rel: "icon", url: "/icons/favicon.ico" },
    // ],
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
      title: APP_DEFAULT_TITLE,
      // title: {
      //   default: APP_DEFAULT_TITLE, // 2nd row: Content title
      //   template: `%s | ${APP_TITLE_TEMPLATE}`,
      // },
      description: APP_DESCRIPTION, // 3rd row: Description
      images: APP_IMAGE ? [APP_IMAGE, ...previousImages] : previousImages,
      url,
    },
    twitter: {
      card: "summary_large_image",
      title: APP_DEFAULT_TITLE,
      // title: {
      //   default: APP_DEFAULT_TITLE, // 2nd row: Content title
      //   template: `%s | ${APP_TITLE_TEMPLATE}`,
      // },
      description: APP_DESCRIPTION, // 3rd row: Description
      images: APP_IMAGE ? [APP_IMAGE, ...previousImages] : previousImages,
      site: url,
    },
  };
};
