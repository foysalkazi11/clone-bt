"use client";
import React from "react";
import { useMeetupLayout } from "../layout";
import MediaList from "@atomic/pages/shelves/partials/MediaList";
import { EmbedViewer } from "@atomic/molecules/Docviewer/Viewer.component";
import GoogleDrive from "@atomic/templates/googleDriveCenter/page";
import useGetAMediaData from "hooks/interface/useGetAMediaData";
import { usePathname, useRouter } from "next/navigation";
import NotionEmbedClient from "@atomic/templates/notionCenter/NotionEmbedClient";
import BlogHub from "../../../../toolbox/posts/page";
import BlogDetailsPage from "../../../../(library)/blogs/[blogId]/page";
import BlogCenterForm from "@atomic/pages/blog/form/page";
import useNavigation from "hooks/useNavigation";
import routes from "routes";

const ClientPages = ({ pageProps }: { pageProps: PageProps }) => {
  const {
    isArchivePage,
    isGoogleDrivePage,
    isShelfDetailsPage,
    isNotionPage,
    isPostListPage,
    isPostDetailsPage,
    isPostEditPage,
  } = useMeetupLayout();

  return (
    <section
      className={`bg-[var(--background-light)] border border-bor-regular border-t-0 h-full max-h-[calc(100vh-var(--header))] relative overflow-hidden`}
    >
      {isArchivePage && <MediaList {...pageProps} />}
      {isShelfDetailsPage && <ShelfDetailsContent />}
      {isGoogleDrivePage && <GoogleDrive {...pageProps} />}
      {isNotionPage && <NotionEmbedClient />}
      {isPostListPage && <BlogHub params={pageProps?.params} />}
      {isPostDetailsPage && (
        <BlogDetailsPage
          params={{
            ...pageProps?.params,
            blogId:
              pageProps?.params?.catchAll?.[
                pageProps?.params?.catchAll?.length - 1
              ] || "",
          }}
        />
      )}
      {isPostEditPage && (
        <BlogCenterForm
          params={{
            ...pageProps?.params,
            blogId:
              pageProps?.params?.catchAll?.[
                pageProps?.params?.catchAll?.length - 2
              ] || "",
            actionType:
              pageProps?.params?.catchAll?.[
                pageProps?.params?.catchAll?.length - 1
              ] || "",
          }}
        />
      )}
    </section>
  );
};

const ShelfDetailsContent = () => {
  const pathName = usePathname();
  const shelvesId = pathName.match(/\/shelves\/([^/]+)/)?.[1];
  const mediaId = pathName.match(/\/media\/([^/]+)/)?.[1];

  const { data } = useGetAMediaData(mediaId || "");
  const router = useRouter();
  const navigate = useNavigation();

  if (!data?.getAMediaVersionData.mediaInfo) {
    return null;
  }

  return (
    <EmbedViewer
      content={{
        ...data?.getAMediaVersionData.mediaInfo!,
        contentFrom: "archive",
        versionId: data?.getAMediaVersionData._id!,
      }}
      contentFrom="archive"
      show={false}
      onShow={() => {}}
      onHide={() =>
        router.push(
          navigate.toSpace({
            page: routes.library_meetup?.shelves,
            keepContext: true,
          }),
        )
      }
    />
  );
};

export default ClientPages;
