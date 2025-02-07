import { Metadata } from "next";

interface MetadataConfig {
  title?: string;
  description?: string;
  templateTitle?: string;
}

export const createMetadata = (config?: MetadataConfig): Metadata => {
  const APP_NAME = "BigTopa";
  const APP_DEFAULT_TITLE = config?.title || "Your Virtual space and meetup";
  const APP_TITLE_TEMPLATE =
    config?.templateTitle || "Virtual space and meetup";
  const APP_DESCRIPTION =
    config?.description || "Big Topa for your Virtual space and meetup";

  return {
    applicationName: APP_NAME,
    title: {
      default: APP_DEFAULT_TITLE,
      template: `%s | ${APP_TITLE_TEMPLATE}`,
    },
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
      title: {
        default: APP_DEFAULT_TITLE,
        template: `%s | ${APP_TITLE_TEMPLATE}`,
      },
      description: APP_DESCRIPTION,
    },
    twitter: {
      card: "summary",
      title: {
        default: APP_DEFAULT_TITLE,
        template: `%s | ${APP_TITLE_TEMPLATE}`,
      },
      description: APP_DESCRIPTION,
    },
  };
};
