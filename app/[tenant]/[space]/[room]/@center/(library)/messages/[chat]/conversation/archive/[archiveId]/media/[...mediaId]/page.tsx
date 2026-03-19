"use client";
import { EmbedViewer } from "@atomic/molecules/Docviewer/Viewer.component";
import useGetAMediaData from "hooks/interface/useGetAMediaData";
import useNavigation from "hooks/useNavigation";
import { useParams } from "next/navigation";
import React from "react";
import routes from "routes";

const MediaPreview = () => {
  const { mediaId, archiveId } = useParams() as Params & { mediaId: string; archiveId: string };
  const navigate = useNavigation();
  const { data } = useGetAMediaData(mediaId);

  return (
    <EmbedViewer
      content={{
        ...data?.mediaInfo!,
        contentFrom: "archive",
        versionId: data?._id!,
      }}
      contentFrom="archive"
      show={false}
      onShow={() => {}}
      onHide={() =>
        navigate.push(
          navigate.toSpace({
            keepContext: true,
            keepConversationContext: true,
            page: routes.library.shelves,
            extension: [archiveId],
          }),
        )
      }
    />
  );
};

export default MediaPreview;
