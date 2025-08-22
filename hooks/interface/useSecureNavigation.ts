import { useState, useCallback } from "react";
import { useRouter } from "next/navigation";
import { useAccessCheck } from "./useAccessCheck";
import notification from "library/notification";

interface SecureNavigationOptions {
  space: string;
  meetupId?: string;
  onSuccess?: () => void;
  onError?: (error: string) => void;
  showNotifications?: boolean;
}

export const useSecureNavigation = () => {
  const [isNavigating, setIsNavigating] = useState(false);
  const router = useRouter();

  const { checkAccess, isChecking } = useAccessCheck();

  const navigateWithAccessCheck = useCallback(
    async (targetPath: string, options: SecureNavigationOptions) => {
      const {
        space,
        meetupId,
        onSuccess,
        onError,
        showNotifications = true,
      } = options;

      setIsNavigating(true);

      try {
        // First, check if the user has access to the target path
        const hasAccess = await checkAccess({
          space,
          pathname: targetPath,
          meetupId,
        });

        if (hasAccess) {
          // If access is granted, proceed with navigation
          router.push(targetPath);

          // Wait a bit to ensure the navigation has started
          await new Promise((resolve) => setTimeout(resolve, 100));

          if (showNotifications) {
            notification("success", "Navigation successful");
          }
          onSuccess?.();
        } else {
          // Access denied
          const errorMsg = "You do not have access to this page";
          if (showNotifications) {
            notification("error", errorMsg);
          }
          onError?.(errorMsg);
        }
      } catch (error) {
        const errorMsg =
          error instanceof Error ? error.message : "Navigation failed";
        if (showNotifications) {
          notification("error", errorMsg);
        }
        onError?.(errorMsg);
      } finally {
        setIsNavigating(false);
      }
    },
    [router, checkAccess],
  );

  return {
    navigateWithAccessCheck,
    isNavigating: isNavigating || isChecking,
  };
};
