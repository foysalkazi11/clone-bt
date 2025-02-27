"use client";
import { EmbedViewer } from "@atomic/molecules/Docviewer/Viewer.component";
import useGetAMediaData from "hooks/interface/useGetAMediaData";
import useNavigation from "hooks/useNavigation";
import { usePathname, useRouter } from "next/navigation";
import React from "react";

interface MediaPreviewProps {
  params: Params & { mediaId: string; archiveId: string };
}
const MediaPreview = (props: MediaPreviewProps) => {
  const { params } = props;
  const router = useRouter();
  const { data } = useGetAMediaData(params.mediaId);
  return (
    <EmbedViewer
      content={{
        ...data?.getAMediaVersionData.mediaInfo!,
        contentFrom: "archive",
        versionId: data?.getAMediaVersionData._id!,
        // mediaId: mediaId // Commented out to avoid error
      }}
      contentFrom="archive"
      // mediaId={mediaId} // Commented out to avoid error
      show={false}
      onShow={() => {}}
      onHide={() => router.back()}
    />
  );
};

export default MediaPreview;
