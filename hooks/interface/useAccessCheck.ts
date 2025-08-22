import { useState, useCallback } from "react";
import { checkUserAccess } from "utils/access/accessCheck";
import { useTenant } from "context/Tenant.context";
import { useUser } from "context/Auth.context";

interface UseAccessCheckParams {
  onAccessGranted?: () => void;
  onAccessDenied?: (error?: string) => void;
}

interface AccessCheckOptions {
  space: string;
  pathname: string;
  meetupId?: string;
}

export const useAccessCheck = ({
  onAccessGranted,
  onAccessDenied,
}: UseAccessCheckParams = {}) => {
  const [isChecking, setIsChecking] = useState(false);
  const [hasAccess, setHasAccess] = useState<boolean | null>(null);
  const [error, setError] = useState<string | null>(null);

  const { token, id: userId } = useUser();
  const { slug: tenant } = useTenant();

  const checkAccess = useCallback(
    async (options: AccessCheckOptions) => {
      if (!userId || !tenant) {
        const errorMsg = "User not authenticated";
        setError(errorMsg);
        onAccessDenied?.(errorMsg);
        return false;
      }

      setIsChecking(true);
      setError(null);
      setHasAccess(null);

      try {
        const result = await checkUserAccess({
          token: token || "",
          tenant,
          space: options.space,
          pathname: options.pathname,
          meetupId: options.meetupId || "",
          userId,
        });

        setHasAccess(result.hasAccess);

        if (result.hasAccess) {
          onAccessGranted?.();
          return true;
        } else {
          const errorMsg = result.error || "Access denied";
          setError(errorMsg);
          onAccessDenied?.(errorMsg);
          return false;
        }
      } catch (err) {
        const errorMsg =
          err instanceof Error ? err.message : "Access check failed";
        setError(errorMsg);
        setHasAccess(false);
        onAccessDenied?.(errorMsg);
        return false;
      } finally {
        setIsChecking(false);
      }
    },
    [userId, tenant, token, onAccessGranted, onAccessDenied],
  );

  const reset = useCallback(() => {
    setIsChecking(false);
    setHasAccess(null);
    setError(null);
  }, []);

  return {
    checkAccess,
    isChecking,
    hasAccess,
    error,
    reset,
  };
};
