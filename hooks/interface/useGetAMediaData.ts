import { useLazyQuery, useQuery } from "@apollo/client";
import { getImage } from "@atomic/templates/contents/ContentList.component";
import { GET_A_MEDIA_DATA } from "@graphql/shelf.graphql";
import { MediaDataType } from "@type/graphql";
import { useParams } from "next/navigation";
import React from "react";
import getUserName from "utils/string/userName";

const useGetAMediaData = (mediaId: string) => {
  // const params = useParams();
  const { data, loading } = useQuery(GET_A_MEDIA_DATA, {
    variables: { mediaId },
    skip: !mediaId,
  });

  // React.useEffect(() => {
  //   if (params?.mediaId) {
  //     getAMediaData({ variables: { mediaId: params?.mediaId as string } });
  //   }
  // }, [params?.mediaId]);

  const media = data?.getAMediaData;
  const { thumbnail = "", icon = "" } = getImage(media as MediaDataType);
  const userName = getUserName(data?.getAMediaData?.senderInfo);
  const userImage = data?.getAMediaData?.senderInfo?.image;

  return { media, thumbnail, icon, userName, userImage, data, loading };
};

export default useGetAMediaData;
