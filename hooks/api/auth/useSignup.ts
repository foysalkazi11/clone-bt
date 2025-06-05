import { useState } from "react";
import { useRouter } from "next/navigation";
import { useLazyQuery, useMutation } from "@apollo/client";
import { CHECK_USER_EXISTENCE } from "@graphql/user.graphql";
import { StatusType } from "@type/graphql";
import { toastError } from "library/toast";
import { signUp, resendSignUpCode } from "aws-amplify/auth";
import { useTenant } from "context/Tenant.context";

interface UseSignupProps {
  onSuccess?: () => void;
  redirectVerification?: (email: string) => void;
}

interface UseSignupReturn {
  loading: boolean;
  handleSignup: (data: { email: string; password: string }) => Promise<void>;
}

export const useSignup = ({
  onSuccess,
  redirectVerification,
}: UseSignupProps = {}): UseSignupReturn => {
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  const { slug: tenant } = useTenant();

  const [checkUser] = useLazyQuery(CHECK_USER_EXISTENCE, {
    fetchPolicy: "no-cache",
  });

  const userExist = async (email: string) => {
    try {
      await resendSignUpCode({ username: email });
      redirectVerification?.(email);
    } catch (error: any) {
      toastError(error.message);
    }
  };

  const handleSignup = async (data: { email: string; password: string }) => {
    if (!tenant) return;
    try {
      setLoading(true);
      const result = await checkUser({
        variables: {
          input: {
            email: data.email,
            tenantId: tenant,
          },
        },
      });

      if (!result || !result.data) return;
      const existence = result.data.checkUserExistence;

      if (existence === StatusType.CurrentTenantExist) {
        throw new Error("User already exists in this tenant, please login");
      } else if (existence === StatusType.DifferentTenantExist) {
        router.push(`/${tenant}/login`);
        toastError(
          "User already exists in this platform under different tenant",
          { autoClose: 5000 },
        );
        localStorage.clear();
      } else {
        const { isSignUpComplete, nextStep } = await signUp({
          username: data.email,
          password: data.password,
          options: {
            userAttributes: {
              email: data.email,
            },
            autoSignIn: true,
          },
        });

        if (!isSignUpComplete && nextStep.signUpStep === "CONFIRM_SIGN_UP") {
          redirectVerification?.(data.email);
        }
        onSuccess?.();
      }
    } catch (error: any) {
      if (error.name === "UsernameExistsException") {
        await userExist(data.email);
      } else {
        toastError(error.message);
      }
    } finally {
      setLoading(false);
    }
  };

  return {
    loading,
    handleSignup,
  };
};
