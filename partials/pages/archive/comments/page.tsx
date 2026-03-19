"use client";
import { MessageOrderType } from "@type/graphql";
import useNavigation from "hooks/useNavigation";
import { useParams, useSearchParams } from "next/navigation";
import React, { useCallback, useRef } from "react";
import { EditorRef } from "@atomic/molecules/Editor/Message/hooks/useEditor";
import { TSpaceMessageQuery } from "hooks/api/useSpaceMessage";
import Comments, {
  CommentsProps,
} from "@atomic/templates/comments/Comments.component";
import { TMenu } from "@atomic/ui/button/menu/Menu.component";
import {
  faCommentSlash,
  faBarsStaggered,
  faHexagonXmark,
} from "@fortawesome/pro-light-svg-icons";
import { useQuery, useMutation } from "@apollo/client";
import notification from "library/notification";
 import { SearchParams } from "@atomic/organism/Threads/types/enums";
import {
  GET_MEDIA_MUTE_STATUS,
  TOGGLE_MUTE_STATUS_FOR_MEDIA,
} from "@graphql/mute.graphql";
import { useMuteStatus } from "context/Mute.context";

const MediaComments = () => {
  const params = useParams() as Params & { archiveId: string; mediaId: string };
  const searchParams = useSearchParams();
  const { tenant, space, archiveId, mediaId: mediaIdParam } = params;
  const [prefix, id] = (mediaIdParam ?? "").split("_");
  const mediaId = prefix === "mediaId" ? id : "";
  const blogId = prefix === "blogId" ? id : "";
  const { toSpace } = useNavigation();

  // Exposing imperative editor relevant methods
  const editorRef = useRef<EditorRef>(null);

  const variables: TSpaceMessageQuery = React.useMemo(
    () => ({
      order: MessageOrderType.Ascending,
      nextToken: "",
      prevToken: "",
      space,
      mediaId,
      blogId,
    }),
    [space, mediaId, blogId],
  );

  const { data: mediaMuteStatus } = useQuery(GET_MEDIA_MUTE_STATUS, {
    variables: { mediaId },
  });
  const [toggleMuteSpaceMedia] = useMutation(TOGGLE_MUTE_STATUS_FOR_MEDIA);
  const { updateMuteStatus } = useMuteStatus();

  //handle mute media
  const handleMuteMedia = useCallback(
    async (mediaId: string) => {
      const platform = "Media";
      try {
        await toggleMuteSpaceMedia({
          variables: { toggleMuteStatusForAMediaMediaId2: mediaId },
          // onCompleted(data, clientOptions) {
          //   if (data.toggleMuteStatusForAMedia === undefined) return;
          //   updateMuteStatus(
          //     "unMutedMediaList",
          //     mediaId,
          //     !data.toggleMuteStatusForAMedia,
          //   );
          // },
          update: (cache, result) => {
            if (result.data?.toggleMuteStatusForAMedia === undefined) return;
            cache.writeQuery({
              query: GET_MEDIA_MUTE_STATUS,
              variables: { mediaId },
              data: {
                getMediaMuteStatus: result.data?.toggleMuteStatusForAMedia,
              },
            });
            updateMuteStatus(
              "unMutedMediaList",
              mediaId,
              !result.data?.toggleMuteStatusForAMedia,
            );
          },
        });
        notification(
          "success",
          `${platform} ${!mediaMuteStatus?.getMediaMuteStatus ? "muted" : "unmuted"} successfully`,
        );
      } catch (error) {
        console.log(error);
        notification(
          "error",
          `${platform} ${!mediaMuteStatus?.getMediaMuteStatus ? "muted" : "unmuted"} failed`,
        );
      }
    },
    [
      toggleMuteSpaceMedia,
      mediaMuteStatus?.getMediaMuteStatus,
      updateMuteStatus,
    ],
  );

  // mute menu
  const menus: TMenu[] = React.useMemo(() => {
    return [
      {
        title: `${!mediaMuteStatus?.getMediaMuteStatus ? "muted" : "unmuted"} Media`,
        icon: faCommentSlash,
        handler: () => handleMuteMedia(mediaId),
        isSelected: mediaMuteStatus?.getMediaMuteStatus,
      },
      {
        title: `Media Timeline`,
        icon: faBarsStaggered,
      },
      {
        title: `Leave Media`,
        icon: faHexagonXmark,
        // handler: () => handleLeaveSpace(spaceId, roomSlug),
      },
    ];
  }, [
    mediaMuteStatus?.getMediaMuteStatus,
    handleMuteMedia,
    mediaId,
    // handleLeaveSpace,
  ]);

  const isRoom = params?.room !== "room";
  const isMeetup = params?.meetup ? params?.meetup !== "meetup" : false;
  const paramsMediaId = searchParams.get(SearchParams.MEDIA_ID);

  const backRoute = toSpace(
    {
      page: "archive",
      extension: [archiveId],
      queryParams: paramsMediaId
        ? {
            [SearchParams.MEDIA_ID]: paramsMediaId,
          }
        : {},
    },
    isRoom,
    isMeetup,
  );

  const commentsProps: CommentsProps = React.useMemo(() => {
    return {
      editorProps: {
        editorRef,
      },
      headerProps: {
        backString: backRoute,
      },
      dataFetchingProps: {
        variables,
      },
      muteProps: {
        muteStatus: mediaMuteStatus?.getMediaMuteStatus ?? false,
        muteMenu: menus,
      },
    };
  }, [variables, mediaMuteStatus?.getMediaMuteStatus, menus, backRoute]);

  return <Comments {...commentsProps} />;
};

export default MediaComments;
