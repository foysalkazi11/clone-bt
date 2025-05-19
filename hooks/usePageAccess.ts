import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { useUserRoleAccess } from "context/UserRoleAccess.context";
import { useSpace } from "context/Space.context";
import { accessibleMenu } from "utils/ui/accessibleMenu";

interface MenuItem {
  title: string;
  link: string;
  icon: any;
}

export const usePageAccess = (menuItems: MenuItem[]) => {
  const router = useRouter();
  const { currentUserAccess } = useUserRoleAccess();
  const { isHome } = useSpace();

  useEffect(() => {
    const hasAccess = accessibleMenu(menuItems, currentUserAccess, isHome).some(
      (item) => window.location.pathname.includes(item.link),
    );

    if (!hasAccess) {
      // Get tenant from URL
      const tenant = window.location.pathname.split("/")[1];
      router.push(`/${tenant}/login`);
    }
  }, [currentUserAccess, isHome, menuItems, router]);
};
