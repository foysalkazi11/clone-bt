const HOST = process.env.NEXT_PUBLIC_IMAGE_DOMAIN;

export enum TenantImageType {
  Logo = "logo",
  Banner = "banner",
  HubCover = "hub-cover",
}

export function getTenantImage(
  type: "logo" | "banner" | "hub",
  tenant: string,
  version?: number,
) {
  if (type === "logo") {
    return `${HOST}/${tenant}/logo?v=${version}`;
  } else if (type === "banner") {
    return `${HOST}/${tenant}/banner?v=${version}`;
  } else if (type === "hub") {
    return `${HOST}/${tenant}/hub-cover?v=${version}`;
  }
  return "";
}

const imagePaths = {
  tenant: {
    logo: (tenant: string, domain?: boolean) =>
      `${domain ? HOST : ""}/${tenant}/logo?v=${Date.now()}`,
    banner: (tenant: string, domain?: boolean) =>
      `${domain ? HOST : ""}/${tenant}/banner?v=${Date.now()}`,
    hubCover: (tenant: string, domain?: boolean) =>
      `${domain ? HOST : ""}/${tenant}/hub-cover?v=${Date.now()}`,
  },
  spaces: {
    discovery: (tenant: string, space: string, domain?: boolean) =>
      `${domain ? HOST : ""}/${tenant}/${space}/cover?v=${Date.now()}`,
    banner: (tenant: string, space: string, domain?: boolean) =>
      `${domain ? HOST : ""}/${tenant}/${space}/banner?v=${Date.now()}`,
  },
  profile: (tenant: string, userId: string, path?: string, domain?: boolean) =>
    `${domain ? HOST : ""}/${tenant}/users/${userId}/${path ?? ""}?v=${Date.now()}`,
};

export default imagePaths;

interface IImagePaths {
  isSrc: boolean;
  tenant: string;
  space?: string;
}

export function getImageUrl(extension: string, typepath: IImagePaths) {
  const { isSrc, tenant, space } = typepath;
  const domain = isSrc ? process.env.NEXT_PUBLIC_IMAGE_DOMAIN : "";
  const spaceSlug = space ? `/${space}` : "";

  return `${domain}/${tenant}${spaceSlug}/${extension}`;
}
