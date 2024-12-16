import { useQuery } from "@apollo/client";
import { getImage } from "@atomic/templates/contents/ContentList.component";
import { GET_A_VERSION_MEDIA } from "@graphql/shelf.graphql";
import { MediaContentFragment, SpaceAccessEnum } from "@type/graphql";
import getUserName from "utils/string/userName";

const useGetAMediaData = (
  mediaVersionId: string,
  setAccessType?: Dispatch<SpaceAccessEnum>,
  setGroups?: Dispatch<any>,
) => {
  const { data, loading } = useQuery(GET_A_VERSION_MEDIA, {
    variables: { mediaVersionId },
    skip: !mediaVersionId,
    onCompleted(data) {
      if (data && data.getAMediaVersionData) {
        if (data.getAMediaVersionData.access && setAccessType && setGroups) {
          setAccessType(data.getAMediaVersionData.access);
          setGroups(data.getAMediaVersionData.groupIds);
        }
      }
    },
  });

  const media = data?.getAMediaVersionData;
  const mediaContent = data?.getAMediaVersionData?.mediaInfo;
  const { thumbnail = "", icon = "" } = getImage(
    media?.mediaInfo as MediaContentFragment,
  );
  const userName = getUserName(mediaContent?.senderInfo);
  const userImage = mediaContent?.senderInfo?.image;

  return {
    mediaVersion: media,
    media: mediaContent,
    thumbnail,
    icon,
    userName,
    userImage,
    data,
    loading,
  };
};

export default useGetAMediaData;
