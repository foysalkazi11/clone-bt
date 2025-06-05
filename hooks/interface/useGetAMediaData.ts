import { useQuery } from "@apollo/client";
import { getImage } from "@atomic/templates/contents/ContentList.component";
import {
  GET_A_VERSION_MEDIA,
  GET_A_VERSION_MEDIA_GLOBAL,
} from "@graphql/shelf.graphql";
import { MediaContentFragment, SpaceAccessEnum } from "@type/graphql";
import getUserName from "utils/string/userName";
import { useUser } from "context/Auth.context";
import { useTenant } from "context/Tenant.context";

const useGetAMediaData = (
  mediaVersionId: string,
  setAccessType?: Dispatch<SpaceAccessEnum>,
  setGroups?: Dispatch<any>,
) => {
  const { id } = useUser();
  const { slug: tenantId } = useTenant();

  const queryVariables = {
    mediaVersionId,
  };

  const { data: hubData, loading: hubLoading } = useQuery(GET_A_VERSION_MEDIA, {
    variables: queryVariables,
    skip: !mediaVersionId || !id,
    onCompleted(data) {
      if (data && data.getAMediaVersionData) {
        if (data.getAMediaVersionData.access && setAccessType && setGroups) {
          setAccessType(data.getAMediaVersionData.access);
          setGroups(data.getAMediaVersionData.groupIds);
        }
      }
    },
  });

  const { data: globalData, loading: globalLoading } = useQuery(
    GET_A_VERSION_MEDIA_GLOBAL,
    {
      variables: queryVariables,
      skip: !mediaVersionId || !!id,
      onCompleted(data) {
        if (data && data.getAMediaVersionDataGlobal) {
          if (
            data.getAMediaVersionDataGlobal.access &&
            setAccessType &&
            setGroups
          ) {
            setAccessType(data.getAMediaVersionDataGlobal.access);
            setGroups(data.getAMediaVersionDataGlobal.groupIds);
          }
        }
      },
    },
  );

  const media = id
    ? hubData?.getAMediaVersionData
    : globalData?.getAMediaVersionDataGlobal;
  const mediaContent = media?.mediaInfo;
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
    data: media,
    loading: id ? hubLoading : globalLoading,
  };
};

export default useGetAMediaData;
