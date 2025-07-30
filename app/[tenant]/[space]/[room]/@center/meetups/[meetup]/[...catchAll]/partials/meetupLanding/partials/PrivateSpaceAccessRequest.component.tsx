import { useMutation } from "@apollo/client";
import RequestAccess from "@atomic/organism/Alert/RequestAccess.component";
import { SEND_JOIN_REQUEST } from "@graphql/component/Authorization.graphql";
import { InviteType } from "@type/graphql";
import { useRoom } from "context/Room.context";
import { useSpace } from "context/Space.context";
import notification from "library/notification";
import { useParams, useRouter } from "next/navigation";

const PrivateSpaceAccessRequest = () => {
  const space = useSpace();
  const room = useRoom();
  const spaceName = space?.space?.name;
  const { tenant, meetup } = useParams();
  const router = useRouter();
  const [onRequestPrivate] = useMutation(SEND_JOIN_REQUEST);
  const meetupId = meetup;

  const onJoinPrivateSpace = async (notes: string) => {
    if (!meetupId) return;
    try {
      await onRequestPrivate({
        variables: {
          input: {
            inviteType: room?.isRoom ? InviteType.Room : InviteType.Space,
            spaceId: space?.space?.slug,
            roomId: room?.slug,
            note: notes,
          },
        },
      });
      notification("success", "Request sent successfully");
      router.push(`/${tenant}`);
    } catch (error) {
      console.log(error);
      notification("error", "Failed to request access");
    }
  };

  return (
    <RequestAccess
      show={true}
      name={spaceName}
      type="private space"
      onSubmit={onJoinPrivateSpace}
      hideModal={() => {
        router.push(`/${tenant}`);
      }}
      message={`You need to be a member of ${spaceName} private space to enter this meeting. You can choose “Request Access`}
    />
  );
};

export default PrivateSpaceAccessRequest;
