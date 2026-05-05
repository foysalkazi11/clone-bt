import Icon from "@atomic/atoms/Icon/Icon.component";
import SimpleModal from "@atomic/molecules/Modal/SimpleModal.component";
import Button from "@atomic/ui/button/default/Button.component";
import { faWebcam } from "@fortawesome/pro-solid-svg-icons";
import { useProgressRouter } from "hooks/useProgressRouter";
import { useParams, usePathname } from "next/navigation";

const SignInModal = () => {
  const { tenant } = useParams();
  const router = useProgressRouter();
  const pathname = usePathname();
  return (
    <SimpleModal isOpen={true} onClose={() => {}}>
      <div className="flex flex-col items-center justify-center min-h-[400px] p-8 text-center">
        <div className="mb-6">
          <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mb-4 mx-auto bg-[var(--primary-light-5)]">
            <Icon
              icon={faWebcam}
              className="text-xl text-primary"
              color="primary"
            />
          </div>
          <h1 className="text-2xl font-semibold text-gray-900 mb-2">
            Join the Meetup
          </h1>
          <p className="text-gray-600 max-w-sm">
            Sign in to your account to participate in this meeting
          </p>
        </div>

        <div className="space-y-3 w-full max-w-xs">
          <Button
            variant="contained"
            butSize="lg"
            onClick={() =>
              router.push(`/${tenant}/login?redirectUrl=${pathname}`)
            }
            className="w-full"
          >
            Sign In
          </Button>
          <p className="text-xs text-gray-500">
            Don&apos;t have an account?{" "}
            <button
              className="font-medium hover:opacity-80 transition-opacity text-secondary"
              onClick={() =>
                router.push(`/${tenant}/signup?redirectUrl=${pathname}`)
              }
            >
              Create one
            </button>
          </p>
        </div>
      </div>
    </SimpleModal>
  );
};

export default SignInModal;
