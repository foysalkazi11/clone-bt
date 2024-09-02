"use client";
import { MessageOrderType } from "@type/graphql";
import useNavigation from "hooks/useNavigation";
import React, { useRef } from "react";
import { EditorRef } from "@atomic/molecules/Editor/Message/hooks/useEditor";
import { TSpaceMessageQuery } from "hooks/api/useSpaceMessage";
import Comments, {
  CommentsProps,
} from "@atomic/templates/comments/Comments.component";

const MediaComments = ({ params, searchParams }: PageProps) => {
  const { tenant, space, archiveId } = params;
  const [prefix, id] = params.mediaId.split("_");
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

  const commentsProps: CommentsProps = React.useMemo(() => {
    return {
      editorProps: {
        editorRef,
      },
      headerProps: {
        backString: `${toSpace({ page: "archive" })}/${archiveId}`,
      },
      dataFetchingProps: {
        variables,
      },
    };
  }, [variables, toSpace, archiveId]);

  return <Comments {...commentsProps} />;
};

export default MediaComments;
