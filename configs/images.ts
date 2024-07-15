const HOST = process.env.NEXT_PUBLIC_IMAGE_UPLOAD_API;
const imagePaths = {
  tenant: {
    logo: (tenant: string, domain?: boolean) =>
      `${domain ? HOST : ""}${tenant}/logo`,
    banner: (tenant: string, domain?: boolean) =>
      `${domain ? HOST : ""}${tenant}/banner`,
    hubCover: (tenant: string, domain?: boolean) =>
      `${domain ? HOST : ""}${tenant}/hub-cover`,
  },
  spaces: {
    discovery: (tenant: string, space: string, domain?: boolean) =>
      `${domain ? HOST : ""}${tenant}/${space}/cover`,
    banner: (tenant: string, space: string, domain?: boolean) =>
      `${domain ? HOST : ""}${tenant}/${space}/banner`,
  },
  profile: (tenant: string, userId: string, path?: string, domain?: boolean) =>
    `${domain ? HOST : ""}${tenant}/users/${userId}/${path ?? ""}`,
};

export default imagePaths;

interface IImagePaths {
  isSrc: boolean;
  tenant: string;
  space?: string;
}

export function getImageUrl(extension: string, typepath: IImagePaths) {
  const { isSrc, tenant, space } = typepath;
  const domain = isSrc ? process.env.NEXT_PUBLIC_IMAGE_UPLOAD_API : "";
  const spaceSlug = space ? `/${space}` : "";

  return `${domain}${tenant}${spaceSlug}/${extension}`;
}
