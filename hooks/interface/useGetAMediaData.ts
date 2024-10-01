import { useQuery } from "@apollo/client";
import { getImage } from "@atomic/templates/contents/ContentList.component";
import { GET_A_MEDIA_DATA } from "@graphql/shelf.graphql";
import { MediaDataType } from "@type/graphql";
import getUserName from "utils/string/userName";

const useGetAMediaData = (mediaId: string) => {
  const { data, loading } = useQuery(GET_A_MEDIA_DATA, {
    variables: { mediaId },
    skip: !mediaId,
  });

  const media = data?.getAMediaData;
  const { thumbnail = "", icon = "" } = getImage(media as MediaDataType);
  const userName = getUserName(data?.getAMediaData?.senderInfo);
  const userImage = data?.getAMediaData?.senderInfo?.image;

  return { media, thumbnail, icon, userName, userImage, data, loading };
};

export default useGetAMediaData;
