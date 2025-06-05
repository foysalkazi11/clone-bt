import { AccessControlType, RoleAccessEnum } from "@type/graphql";

export interface MenuItem {
  link: string;
  title: string;
  icon: any;
  iconSolid?: any;
  submenu?: MenuItem[];
}

type MenuType = "library" | "settings" | "spaces";

export const accessibleMenu = (
  menuItems: MenuItem[],
  userAccess: AccessControlType,
  isHome: boolean,
  menuType: MenuType = "library",
) => {
  const hasAccess = (title: string): boolean => {
    // Get the appropriate access object based on menuType and isHome
    const access = isHome
      ? userAccess.tenantAccess.hubAccess[menuType]
      : userAccess.entityAccess[menuType];

    const accessKey = title.toLowerCase().replace(/\s+/g, "");
    const accessMenu = access[accessKey as keyof typeof access];

    if (menuType === "library" && title === "Direct Message") {
      const access = isHome
        ? userAccess.tenantAccess.hubAccess[menuType]
        : userAccess.entityAccess[menuType];
      const libraryAccess = access.directMessages;

      return typeof libraryAccess === "object"
        ? (libraryAccess as { root: RoleAccessEnum }).root !== RoleAccessEnum.Na
        : libraryAccess !== RoleAccessEnum.Na;
    }

    // Check access based on menuType
    return typeof accessMenu === "object"
      ? (accessMenu as { root: RoleAccessEnum }).root !== RoleAccessEnum.Na
      : (accessMenu as RoleAccessEnum) !== RoleAccessEnum.Na;
  };

  const finalMenu = menuItems.filter((item) => hasAccess(item.title));
  // console.log({ finalMenu });
  return finalMenu;
};
