import { AccessControlType, RoleType } from "@type/graphql";
import imagePaths from "configs/images";
import { DEFAULT_USER } from "data/users";
import { headers } from "next/headers";
import { defaultUserAccess } from "utils/access/accessCheck";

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

async function getUser(): Promise<ITenantUser> {
  const headersList = await headers();
  const id = headersList.get("id");
  const tenant = headersList.get("Tenant");
  const userAccess = headersList.get("userAccess");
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
    tenant: tenant || "",
  };
}

export const getUserAccess = async (): Promise<AccessControlType> => {
  const headersList = await headers();
  const userAccess = headersList.get("userAccess");
  try {
    if (!userAccess) return defaultUserAccess;

    const parsedAccess = JSON.parse(userAccess);
    // Basic type checking to ensure the structure matches AccessControlType
    if (!parsedAccess?.entityAccess || !parsedAccess?.tenantAccess) {
      console.warn("Invalid userAccess structure in headers");
      return defaultUserAccess;
    }

    return parsedAccess;
  } catch (error) {
    console.error("Error parsing userAccess:", error);
    return defaultUserAccess;
  }
};

export default getUser;
