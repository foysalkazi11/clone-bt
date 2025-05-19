"use client";
import { createContext, useContext, useEffect, ReactNode } from "react";
import { useRouter, usePathname, useParams } from "next/navigation";
import { useUserRoleAccess } from "context/UserRoleAccess.context";
import { accessibleMenu } from "utils/ui/accessibleMenu";
import { defaultMenuItems, isPublicPath } from "utils/access/publicPath";

interface MenuItem {
  title: string;
  link: string;
  icon: any;
}

interface PageAccessContextType {
  menuItems: MenuItem[];
}

const PageAccessContext = createContext<PageAccessContextType>({
  menuItems: defaultMenuItems,
});

export const usePageAccess = () => useContext(PageAccessContext);

export const PageAccessProvider = ({ children }: { children: ReactNode }) => {
  const router = useRouter();
  const pathname = usePathname();
  const { currentUserAccess } = useUserRoleAccess();
  //   const { isHome } = useSpace();
  const params = useParams();
  const isHome = params?.space === "home";

  useEffect(() => {
    const tenant = params?.tenant as string;
    const space = params?.space as string;
    const meetupId = pathname.match(/\/meetups\/([^\/]+)/)?.[1] || "";
    const shelfId = pathname.match(/\/shelves\/([^\/]+)/)?.[1] || "";
    const mediaId = pathname.match(/\/media\/([^\/]+)/)?.[1] || "";

    // Skip access check for public paths
    if (isPublicPath(pathname, tenant, space, meetupId, shelfId, mediaId)) {
      return;
    }

    const hasAccess = accessibleMenu(
      defaultMenuItems,
      currentUserAccess,
      isHome,
    );

    if (!hasAccess.some((item) => pathname.includes(item.link))) {
      router.push(`/${tenant}/login`);
    }
  }, [
    currentUserAccess,
    isHome,
    params?.space,
    params?.tenant,
    pathname,
    router,
  ]);

  return (
    <PageAccessContext.Provider value={{ menuItems: defaultMenuItems }}>
      {children}
    </PageAccessContext.Provider>
  );
};
