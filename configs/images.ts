const HOST = process.env.NEXT_PUBLIC_IMAGE_DOMAIN;

export enum TenantImageType {
  Logo = "logo",
  Banner = "banner",
  HubCover = "hub-cover",
}

const version = typeof window !== "undefined" ? Date.now() : 0;

export function getTenantImage(
  type: "logo" | "banner" | "hub",
  tenant: string,
  options?: {
    version?: boolean;
    domain?: boolean;
  },
) {
  const { version = true, domain = false } = options || {};
  const extension = version ? `?v=${version}` : "";
  const host = domain ? HOST : "";
  if (type === "logo") {
    return `${host}/${tenant}/logo${extension}`;
  } else if (type === "banner") {
    return `${host}/${tenant}/banner${extension}`;
  } else if (type === "hub") {
    return `${host}/${tenant}/hub-cover${extension}`;
  }
  return "";
}

export function getAvatarPath(
  tenant: string,
  userId: string,
  options?: {
    version?: boolean;
    domain?: boolean;
    path?: string;
  },
) {
  const { version = true, domain = false, path = "avatar" } = options || {};
  const extension = version ? `?v=${version}` : "";
  return `${domain ? HOST : ""}/${tenant}/users/${userId}/${path ?? ""}${extension}`;
}

const imagePaths = {
  tenant: {
    logo: (tenant: string, domain?: boolean) =>
      `${domain ? HOST : ""}/${tenant}/logo?v=${version}`,
    banner: (tenant: string, domain?: boolean) =>
      `${domain ? HOST : ""}/${tenant}/banner?v=${version}`,
    hubCover: (tenant: string, domain?: boolean) =>
      `${domain ? HOST : ""}/${tenant}/hub-cover?v=${version}`,
  },
  profile: (tenant: string, userId: string, path?: string, domain?: boolean) =>
    `${domain ? HOST : ""}/${tenant}/users/${userId}/${path ?? ""}?v=${version}`,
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

export const DEFAULT_IMAGE =
  "https://bigtopa-bucket.s3.amazonaws.com/default-user.jpg";
