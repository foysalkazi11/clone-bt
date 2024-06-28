const HOST = process.env.NEXT_PUBLIC_IMAGE_UPLOAD_API;
const imagePaths = {
  tenant: {
    logo: (tenant: string, domain?: boolean) =>
      `${domain ? HOST : ""}${tenant}/logo`,
    banner: (tenant: string, domain?: boolean) =>
      `${domain ? HOST : ""}${tenant}/banner`,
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
