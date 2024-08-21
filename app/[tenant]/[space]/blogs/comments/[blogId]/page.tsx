"use client";
import { EditorRef } from "@atomic/molecules/Editor/Message/hooks/useEditor";
import Comments, {
  CommentsProps,
} from "@atomic/templates/comments/Comments.component";
import { getImage } from "@atomic/templates/contents/ContentList.component";
import { icon } from "@fortawesome/fontawesome-svg-core";
import {
  LinkTypeEnum,
  MediaTypeEnum,
  MessageOrderType,
  SpaceBlog,
} from "@type/graphql";
import { useUser } from "context/Auth.context";
import useGetBlogDetails from "hooks/api/useGetBlogDetails";
import { TSpaceMessageQuery } from "hooks/api/useSpaceMessage";
import useUpdateMediaRating from "hooks/api/useUpdateMediaRating";
import useNavigation from "hooks/useNavigation";
import React, { useCallback } from "react";
import routes from "routes";

const BlogComments = ({ params }: PageProps) => {
  const { tenant, space, blogId } = params;
  const user = useUser();
  const editorRef = React.useRef<EditorRef>(null);
  const [blogInfo, setBlogInfo] = React.useState<SpaceBlog | undefined>();
  // const { data: mediaData, loading: mediaLoading } = useGetBlogDetails(
  //   space || "",
  //   blogId || "",
  // );
  const mediaLoading = false;
  const { toSpace } = useNavigation();
  const blogsRoute = toSpace({
    page: routes.library.blogs,
  });

  const updateUserRating = useUpdateMediaRating();
  // const handleChangeUserRating = useCallback(
  //   (newRating: number) => {
  //     updateUserRating({
  //       mediaId: blogInfo?._id || "",
  //       rating: newRating,
  //       isBlogRating: true,
  //     });
  //   },
  //   [blogInfo?._id, updateUserRating],
  // );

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
    };
  }, [
    // blogInfo,
    blogsRoute,
    // handleChangeUserRating,
    // mediaLoading,
    // user.name,
    variables,
  ]);

  return <Comments {...commentsProps} />;
};

export default BlogComments;
