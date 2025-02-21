"use client";

import { EmbedViewer } from "@atomic/molecules/Docviewer/Viewer.component";
import { SearchParams } from "@atomic/organism/Threads/types/enums";
import ArchiveList from "@atomic/pages/archive";
import useGetAMediaData from "hooks/interface/useGetAMediaData";
import { usePathname, useRouter } from "next/navigation";

const ArchiveListPage = (props: PageProps) => {
  const { params, searchParams } = props;
  const mediaId = searchParams[SearchParams.MEDIA_ID] as string;

  const { data } = useGetAMediaData(mediaId);
  const router = useRouter();
  const pathname = usePathname();

  return mediaId ? (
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
      onHide={() => router.replace(pathname)}
    />
  ) : (
    <ArchiveList {...props} contentFrom="archive" />
  );
};

export default ArchiveListPage;
