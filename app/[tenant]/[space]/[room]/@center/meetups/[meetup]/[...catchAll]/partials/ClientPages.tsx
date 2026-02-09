"use client";

import React from "react";
import dynamic from "next/dynamic";
import { useMeetupLayout } from "../layout";
import useGetAMediaData from "hooks/interface/useGetAMediaData";
import { usePathname, useRouter } from "next/navigation";
import useNavigation from "hooks/useNavigation";
import routes from "routes";
import Spinner from "@atomic/atoms/Spinner/Spinner.component";

const MediaList = dynamic(
  () => import("@atomic/pages/shelves/partials/MediaList"),
  { ssr: false, loading: () => <Spinner /> }
);

const EmbedViewer = dynamic(
  () =>
    import("@atomic/molecules/Docviewer/Viewer.component").then((m) => ({
      default: m.EmbedViewer,
    })),
  { ssr: false, loading: () => <Spinner /> }
);

const GoogleDrive = dynamic(
  () => import("@atomic/templates/googleDriveCenter/page"),
  { ssr: false, loading: () => <Spinner /> }
);

const NotionEmbedClient = dynamic(
  () => import("@atomic/templates/notionCenter/NotionEmbedClient"),
  { ssr: false, loading: () => <Spinner /> }
);

const BlogHub = dynamic(() => import("../../../../toolbox/posts/page"), {
  ssr: false,
  loading: () => <Spinner />,
});

const BlogDetailsPage = dynamic(
  () => import("../../../../(library)/blogs/[blogId]/page"),
  { ssr: false, loading: () => <Spinner /> }
);

const BlogCenterForm = dynamic(
  () => import("@atomic/pages/blog/form/page"),
  { ssr: false, loading: () => <Spinner /> }
);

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
  const mediaId = pathName.match(/\/media\/([^/]+)/)?.[1];

  const { data } = useGetAMediaData(mediaId || "");
  const router = useRouter();
  const navigate = useNavigation();

  if (!data?.mediaInfo) {
    return null;
  }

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
