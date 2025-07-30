import { useMutation } from "@apollo/client";
import PublicJoin from "@atomic/organism/Alert/PublicJoin.component";
import { GET_MEETUP_TODAY_ACCESS_STATUS } from "@graphql/meetup.graphql";
import { JOIN_SPACE } from "@graphql/space.graphql";
import { useSpace } from "context/Space.context";
import notification from "library/notification";
import { useParams, useRouter } from "next/navigation";
import React from "react";

const PublicSpaceJoinRequest = () => {
  const { tenant, meetup } = useParams();
  const router = useRouter();
  const space = useSpace();
  const spaceName = space?.space?.name;
  const [onJoinPublic, { loading }] = useMutation(JOIN_SPACE, {
    refetchQueries: [GET_MEETUP_TODAY_ACCESS_STATUS],
  });

  const onJoinPublicSpace = async () => {
    try {
      await onJoinPublic({
        variables: {
          spaceId: space?.space?.slug,
        },
      });
      notification("success", "Joined space successfully");
    } catch (error) {
      console.log(error);
      notification("error", "Failed to join space");
    }
  };
  return (
    <PublicJoin
      title="Join Space"
      name={spaceName}
      type="public space"
      show={true}
      onSubmit={onJoinPublicSpace}
      hideModal={() => {
        router.push(`/${tenant}`);
      }}
      message={`You need to be a member of ${spaceName} public space to enter this meeting. Choose Join now to enter.`}
      loading={loading}
      isCloseModalAfterSubmit={false}
    />
  );
};

export default PublicSpaceJoinRequest;
