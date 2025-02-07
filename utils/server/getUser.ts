import { RoleType } from "@type/graphql";
import imagePaths from "configs/images";
import { DEFAULT_USER } from "data/users";
import { headers } from "next/headers";

export interface ITenantUser {
  id: string;
  name: string;
  email: string;
  image: string;
  role: RoleType;
  existInTenant: boolean;
  token: string;
  tenant: string;
}

function getUser(): ITenantUser {
  const headersList = headers();
  const id = headersList.get("id");
  const tenant = headersList.get("Tenant");
  return {
    id: id ?? DEFAULT_USER.id,
    name: headersList.get("name") ?? DEFAULT_USER.name,
    email: headersList.get("email") ?? DEFAULT_USER.email,
    image:
      id && tenant
        ? imagePaths.profile(tenant, id, "avatar", true)
        : "/assets/images/placeholder/default-user.jpg",
    role: (headersList.get("role") as RoleType) ?? DEFAULT_USER.role,
    existInTenant: headersList.get("existing") === "yes" ? true : false,
    token: headersList.get("token") ?? DEFAULT_USER.token,
    tenant: process.env.NEXT_PUBLIC_AUTH_TENANT || tenant || "",
  };
}

export default getUser;
