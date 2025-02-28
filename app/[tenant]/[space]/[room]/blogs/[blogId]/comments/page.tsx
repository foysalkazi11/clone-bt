"use client";
import { useMutation, useQuery } from "@apollo/client";
import { TMenu } from "@atomic/atoms/Menu/Menu.component";
import notification from "library/notification";
import { EditorRef } from "@atomic/molecules/Editor/Message/hooks/useEditor";
import Comments, {
  CommentsProps,
} from "@atomic/templates/comments/Comments.component";
import {
  faCommentSlash,
  faBarsStaggered,
  faHexagonXmark,
} from "@fortawesome/pro-light-svg-icons";
import {
  GET_BLOG_MUTE_STATUS,
  TOGGLE_MUTE_STATUS_FOR_BLOG,
} from "@graphql/mute.graphql";

import { MessageOrderType } from "@type/graphql";
import { useMuteStatus } from "context/Mute.context";
import { TSpaceMessageQuery } from "hooks/api/useSpaceMessage";
import useNavigation from "hooks/useNavigation";
import React, { Fragment } from "react";
import routes from "routes";
import Actionbar from "@atomic/organism/Actionbar/Actionbar.component";

const BlogComments = ({ params }: PageProps) => {
  const { tenant, space, blogId } = params;
  const editorRef = React.useRef<EditorRef>(null);

  // const { data: mediaData, loading: mediaLoading } = useGetBlogDetails(
  //   space || "",
  //   blogId || "",
  // );
  const mediaLoading = false;
  const { toSpace } = useNavigation();
  const blogsRoute = toSpace({
    page: routes.library.blogs,
  });

  const variables: TSpaceMessageQuery = React.useMemo(
    () => ({
      order: MessageOrderType.Ascending,
      nextToken: "",
      prevToken: "",
      space,
      mediaId: "",
      blogId,
    }),
    [space, blogId],
  );

  const { data: blogMuteStatus } = useQuery(GET_BLOG_MUTE_STATUS, {
    variables: { blogId },
  });
  const [toggleMuteBlog] = useMutation(TOGGLE_MUTE_STATUS_FOR_BLOG);
  const { updateMuteStatus } = useMuteStatus();

  //handle mute media
  const handleMuteBlog = React.useCallback(
    async (blogId: string) => {
      const platform = "Blog";
      try {
        await toggleMuteBlog({
          variables: { toggleMuteStatusForABlogBlogId2: blogId },
          update: (cache, result) => {
            if (result.data?.toggleMuteStatusForABlog === undefined) return;
            cache.writeQuery({
              query: GET_BLOG_MUTE_STATUS,
              variables: { blogId },
              data: {
                getBlogMuteStatus: result.data?.toggleMuteStatusForABlog,
              },
            });
            updateMuteStatus(
              "unMutedMediaList",
              blogId,
              !result.data?.toggleMuteStatusForABlog,
            );
          },
        });
        notification(
          "success",
          `${platform} ${!blogMuteStatus?.getBlogMuteStatus ? "muted" : "unmuted"} successfully`,
        );
      } catch (error) {
        console.log(error);
        notification(
          "error",
          `${platform} ${!blogMuteStatus?.getBlogMuteStatus ? "muted" : "unmuted"} failed`,
        );
      }
    },
    [toggleMuteBlog, blogMuteStatus?.getBlogMuteStatus, updateMuteStatus],
  );

  // mute menu
  const menus: TMenu[] = React.useMemo(() => {
    return [
      {
        title: `${!blogMuteStatus?.getBlogMuteStatus ? "muted" : "unmuted"} Media`,
        icon: faCommentSlash,
        handler: () => handleMuteBlog(blogId),
        isSelected: blogMuteStatus?.getBlogMuteStatus,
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
    blogMuteStatus?.getBlogMuteStatus,
    handleMuteBlog,
    blogId,
    // handleLeaveSpace,
  ]);

  const commentsProps: CommentsProps = React.useMemo(() => {
    return {
      editorProps: {
        editorRef,
      },
      headerProps: {
        backString: blogsRoute,
      },
      // mediaInfoProps: {
      //   icon: "link",
      //   loading: mediaLoading,
      //   name: blogInfo?.title || "No title",
      // },
      // userRatingProps: {
      //   loading: mediaLoading,
      //   useRating: blogInfo?.myRating || 0,
      //   userName: user.name,
      //   updateRating: handleChangeUserRating,
      // },
      dataFetchingProps: {
        variables,
      },
      muteProps: {
        muteStatus: blogMuteStatus?.getBlogMuteStatus ?? false,
        muteMenu: menus,
      },
    };
  }, [
    // blogInfo,
    blogsRoute,
    // handleChangeUserRating,
    // mediaLoading,
    // user.name,
    variables,
    blogMuteStatus?.getBlogMuteStatus,
    menus,
  ]);

  return (
    <Fragment>
      <Actionbar
        title="Comments"
        onBack={() =>
          toSpace({ page: routes.library.blogs, extension: [blogId] })
        }
      />
      <Comments {...commentsProps} height="calc(100vh - 12.5rem)" />
    </Fragment>
  );
};

export default BlogComments;
