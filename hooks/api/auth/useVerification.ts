import { useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { autoSignIn, confirmSignUp } from "aws-amplify/auth";
import { toastError } from "library/toast";
import { useMutation } from "@apollo/client";
import { CREATE_USER } from "@graphql/user.graphql";

interface UseVerificationProps {
  onSuccess?: () => void;
  email?: string;
}

interface UseVerificationReturn {
  loading: boolean;
  handleVerification: (data: { token: string }) => Promise<void>;
}

export const useVerification = ({
  onSuccess,
  email,
}: UseVerificationProps = {}): UseVerificationReturn => {
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  const params = useParams();
  const [createUser] = useMutation(CREATE_USER);

  const handleVerification = async (data: { token: string }) => {
    if (!email) return;
    try {
      setLoading(true);
      const { isSignUpComplete } = await confirmSignUp({
        username: email,
        confirmationCode: data.token,
      });

      if (!isSignUpComplete) {
        throw new Error("Could not confirm sign up");
      }
      // router.push(navigation.toTenant("login"));
      // setLoading(false);
      await createUser({
        variables: {
          input: {
            email: email,
            tenantId: params.tenant as string,
          },
        },
      });
      const { isSignedIn, nextStep } = await autoSignIn();
      console.log({ out: "out", isSignedIn, nextStep });
      if (isSignedIn && nextStep.signInStep === "DONE") {
        console.log({ in: "in", isSignedIn, nextStep });
        if (onSuccess) {
          await onSuccess?.();
          return;
        }

        return window.location.reload();
      } else throw new Error("Could not confirm sign up");
    } catch (error: any) {
      console.log(error);
      toastError(error.message);
    } finally {
      setLoading(false);
    }
  };

  return {
    loading,
    handleVerification,
  };
};
