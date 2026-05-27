import Icon from "@atomic/atoms/Icon/Icon.component";
import SimpleModal from "@atomic/molecules/Modal/SimpleModal.component";
import Button from "@atomic/ui/button/default/Button.component";
import { faWebcam } from "@fortawesome/pro-solid-svg-icons";
import { useProgressRouter } from "hooks/useProgressRouter";
import { useParams } from "next/navigation";

const AccessDeniedModal = () => {
  const { tenant } = useParams();
  const router = useProgressRouter();

  return (
    <SimpleModal isOpen={true} onClose={() => {}}>
      <div className="flex flex-col items-center justify-center min-h-[400px] p-8 text-center">
        <div className="mb-6">
          <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mb-4 mx-auto">
            <Icon
              icon={faWebcam}
              className="text-xl text-red-600"
              color="danger"
            />
          </div>
          <h1 className="text-2xl font-semibold text-gray-900 mb-2">
            Access Denied
          </h1>
          <p className="text-gray-600 max-w-sm">
            You do not have permission to access this meeting. Please contact
            the meeting organizer for access.
          </p>
        </div>

        <div className="space-y-3 w-full max-w-xs">
          <Button
            variant="contained"
            butSize="lg"
            onClick={() => router.push(`/${tenant}`)}
            className="w-full"
          >
            Back to Home
          </Button>
        </div>
      </div>
    </SimpleModal>
  );
};

export default AccessDeniedModal;
