"use client";
import { EditorRef } from "@atomic/molecules/Editor/Message/hooks/useEditor";
import Comments, {
  CommentsProps,
} from "@atomic/templates/comments/Comments.component";
import { getImage } from "@atomic/templates/contents/ContentList.component";
import { icon } from "@fortawesome/fontawesome-svg-core";
import { LinkTypeEnum, MediaTypeEnum, MessageOrderType } from "@type/graphql";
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
  const { data: mediaData, loading: mediaLoading } = useGetBlogDetails(
    space || "",
    blogId || "",
  );
  const { toSpace } = useNavigation();
  const blogs = toSpace({
    page: routes.library.blogs,
  });

  const updateUserRating = useUpdateMediaRating();
  const handleChangeUserRating = useCallback(
    (newRating: number) => {
      updateUserRating({
        mediaId: mediaData?.getASpaceBlogById?._id || "",
        rating: newRating,
        isBlogRating: true,
      });
    },
    [mediaData?.getASpaceBlogById?._id, updateUserRating],
  );

  const variables: TSpaceMessageQuery = React.useMemo(
    () => ({
      order: MessageOrderType.Ascending,
      nextToken: "",
      prevToken: "",
      space,
      mediaId: "",
      blogId: "",
    }),
    [space],
  );

  const commentsProps: CommentsProps = React.useMemo(() => {
    return {
      editorProps: {
        editorRef,
      },
      headerProps: {
        backString: blogs,
      },
      mediaInfoProps: {
        icon: "link",
        loading: mediaLoading,
        name: mediaData?.getASpaceBlogById?.title || "No title",
      },
      userRatingProps: {
        loading: mediaLoading,
        useRating: mediaData?.getASpaceBlogById?.myRating || 0,
        userName: user.name,
        updateRating: handleChangeUserRating,
      },
      dataFetchingProps: {
        variables: { ...variables, blogId: mediaData?.getASpaceBlogById?._id },
      },
    };
  }, [
    mediaData?.getASpaceBlogById,
    blogs,
    handleChangeUserRating,
    mediaLoading,
    user.name,
    variables,
  ]);

  return <Comments {...commentsProps} />;
};

export default BlogComments;
