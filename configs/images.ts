const HOST = process.env.NEXT_PUBLIC_IMAGE_HOST;
const imagePaths = {
  tenant: {
    logo: (tenant: string, domain?: boolean) => `${domain ? HOST : ""}${tenant}/logo`,
    banner: (tenant: string, domain?: boolean) => `${domain ? HOST : ""}${tenant}/banner`,
  },
  spaces: {
    logo: (tenant: string, space: string, domain?: boolean) => `${domain ? HOST : ""}${tenant}/${space}/logo`,
    banner: (tenant: string, space: string, domain?: boolean) => `${domain ? HOST : ""}${tenant}/${space}/banner`,
  },
  profile: (tenant: string, userId: string, path?: string, domain?: boolean) =>
    `${domain ? HOST : ""}${tenant}/users/${userId}/${path ?? ""}`,
};

export default imagePaths;
