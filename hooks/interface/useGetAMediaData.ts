import { useQuery } from "@apollo/client";
import { getImage } from "@atomic/templates/contents/ContentList.component";
import { GET_A_MEDIA_DATA } from "@graphql/shelf.graphql";
import { SpaceAccessEnum } from "@type/graphql";
import getUserName from "utils/string/userName";

const useGetAMediaData = (
  mediaId: string,
  setAccessType?: Dispatch<SpaceAccessEnum>,
  setGroups?: Dispatch<any>,
) => {
  const { data, loading } = useQuery(GET_A_MEDIA_DATA, {
    variables: { mediaId },
    skip: !mediaId,
    onCompleted(data) {
      if (data && data.getAMediaData) {
        if (data.getAMediaData.access && setAccessType && setGroups) {
          setAccessType(data.getAMediaData.access);
          setGroups(data.getAMediaData.groupIds);
        }
      }
    },
  });

  const media = data?.getAMediaData;
  const { thumbnail = "", icon = "" } = getImage(media as MediaDataType);
  const userName = getUserName(data?.getAMediaData?.senderInfo);
  const userImage = data?.getAMediaData?.senderInfo?.image;

  return { media, thumbnail, icon, userName, userImage, data, loading };
};

export default useGetAMediaData;
