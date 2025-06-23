/* eslint-disable jsx-a11y/alt-text */
/* eslint-disable react-hooks/rules-of-hooks */
"use client";
import React, { Fragment, useEffect, useState } from "react";
import IconButton from "@atomic/ui/button/icon/IconButton.component";
import {
  faArrowDownToLine,
  faArrowLeft,
  faBarsStaggered,
  faChevronDown,
  faEllipsisV,
  faTimes,
} from "@fortawesome/pro-regular-svg-icons";
import Icon from "@atomic/atoms/Icon/Icon.component";
import Modal from "../Modal/Modal.component";

import styles from "./Viewer.module.scss";
import Link from "next/link";

import ExternalLink from "./partials/ExternalLink";
import Audio from "./partials/Audio";
import Video from "./partials/Video";
import { Unsupported, UnsupportedFileType } from "./partials/Unsupported";
import Document from "./partials/Document";
import Image from "./partials/Image";
import { MediaContentFragment, MediaTypeEnum } from "@type/graphql";
import useNavigation from "hooks/useNavigation";
import { useParams } from "next/navigation";
import { SearchParams } from "@atomic/organism/Threads/types/enums";
import useShelf, { useShelves } from "hooks/api/useShelf";
import Menu from "@atomic/ui/button/menu/Menu.component";
import {
  faFolders,
  faShareNodes,
  faWindow,
} from "@fortawesome/pro-light-svg-icons";
import { getImage } from "@atomic/templates/contents/ContentList.component";
import { GeneralViewerFooter as Footer } from "./partials/ViewerFooter";
import { NotionPreview } from "./partials/NotionPreview";
import { Client } from "@notionhq/client";
import { NotionCompatAPI } from "notion-compat";
import { addons } from "library/axios";
import { useUser } from "context/Auth.context";
import { useTenant } from "context/Tenant.context";
import addContentToStream from "utils/storage/addContentToStream";
import { useRoom } from "context/Room.context";
import { useSpace } from "context/Space.context";
import routes from "routes";
import {
  faChevronLeft,
  faChevronRight,
} from "@fortawesome/pro-solid-svg-icons";
import Thumbnails from "./partials/Previews";
import { useMediaQuery } from "hooks/interface/useMediaQuery";

export type ContentFragment = MediaContentFragment & {
  contentFrom?: "archive" | "pageContent";
  versionId?: string;
  folderId?: string;
};

interface ViewerProps {
  show: boolean;
  content: ContentFragment | null;
  contentFrom?: "archive" | "pageContent";
  onShow: (content: ContentFragment) => void;
  onHide: () => void;
  onAddToShelf?: (folderId: string, file: ContentFragment) => void;
}

const Viewer = (props: React.PropsWithChildren<ViewerProps>) => {
  const { show, onHide } = props;
  return (
    <Modal className={styles.viewer} show={show} hideModal={onHide}>
      <EmbedViewer {...props} />
    </Modal>
  );
};

export const EmbedViewer = (props: ViewerProps) => {
  const { content, onHide, onAddToShelf } = props;
  const params = useParams();
  const navigate = useNavigation();
  const shelves = useShelves();
  const isRoom = params?.room !== "room";
  const isMeetup = params?.meetup ? params?.meetup !== "meetup" : false;
  const toggleShelf = useShelf(shelves);
  const isMobile = useMediaQuery("md");

  const isEmoji = (str: string) => {
    const urlRegex = /^(https?:\/\/|www\.)[^\s]+$/;
    if (urlRegex.test(str)) {
      return false;
    }

    const base64Regex = /^(data:\w+\/[a-zA-Z+\-.]+;base64,)?([A-Za-z0-9+/=]+)$/;
    if (base64Regex.test(str)) {
      return false;
    }

    const emojiRegex = /(?:[\p{Emoji}\u200d]+)(?![\w.])/gu;
    return emojiRegex.test(str);
  };

  if (!content) return;

  const { name, url, linkMetaData, mediaType } = content;
  const { icon } = getImage(content);

  function addToStream() {
    if (!content) return;
    const uid = addContentToStream(content);
    navigate.push(
      navigate.toSpace(
        {
          page: isMeetup
            ? routes.library_meetup.stream
            : routes.library.participants,
          queryParams: {
            [SearchParams.MESSAGE_SHARE_POINTER]: uid,
          },
        },
        isRoom,
        isMeetup,
      ),
    );
  }
  return (
    <Fragment>
      <header className={styles.viewer__header}>
        <IconButton
          icon={faTimes}
          variant="outline"
          iconColor={undefined}
          onClick={onHide}
          className="mr-2"
        />

        {mediaType === MediaTypeEnum.Link && linkMetaData?.platform?.favicon ? (
          !isEmoji(linkMetaData?.platform?.favicon) ? (
            <img
              src={
                linkMetaData?.platform?.favicon ||
                "/assets/images/placeholder/view.png"
              }
              alt={"img"}
              height={32}
              width={32}
              className="mr-2"
            />
          ) : (
            <span className="mr-2">
              {/* If the favicon is not an image, display it as text (emoji) */}
              {linkMetaData?.platform?.favicon}
            </span>
          )
        ) : (
          <Icon size={32} className="mr-2">
            {icon}
          </Icon>
        )}
        <h3 className="line-clamp-1">{name}</h3>
        <div className="flex items-center">
          {!isMobile && (
            <>
              <IconButton
                style={{ marginRight: "0.3125rem" }}
                iconSize={20}
                icon={faShareNodes}
                onClick={() => {
                  navigator.share({
                    text: url || "",
                  });
                }}
              />
            </>
          )}

          {props?.contentFrom !== "archive" && (
            <IconButton
              style={{ marginRight: "0.3125rem" }}
              iconSize={20}
              icon={faBarsStaggered}
              onClick={addToStream}
            />
          )}
          {content.mediaType === MediaTypeEnum.Link ||
          content.mediaType === MediaTypeEnum.Blog ? null : (
            <a
              href={url || ""}
              download
              target="_blank"
              rel="noopener noreferrer"
            >
              <IconButton icon={faArrowDownToLine} iconSize={20} />
            </a>
          )}

          <Menu
            items={[
              ...(isMobile
                ? [
                    {
                      title: "Share",
                      icon: faShareNodes,
                      handler: () => {
                        navigator.share({
                          text: url || "",
                        });
                      },
                    },
                  ]
                : []),
              ...(shelves?.length
                ? [
                    {
                      title: "Add to Shelf",
                      icon: faFolders,
                      submenu: shelves.map(({ _id, archiveInfo: folder }) => ({
                        title: folder.archiveName,
                        icon: faFolders,
                        isSelected: folder.files?.includes(content?._id || ""),
                        handler: () =>
                          onAddToShelf
                            ? onAddToShelf(_id, content)
                            : toggleShelf(
                                {
                                  files: [
                                    {
                                      _id: content?._id!,
                                      mediaType: content?.mediaType,
                                      spaceId: content?.spaceInfo?._id || "",
                                      createdAt: content?.createdAt,
                                      // roomId: roomInfo?._id,
                                      url: content?.url,
                                      name: content?.name,
                                      // title: content?.name || "",
                                      image: content?.image || "",
                                    },
                                  ],
                                  archiveId: folder._id,
                                  spaceId: (params.space as string) || "",
                                },
                                "ADD",
                                //@ts-ignore
                                [media],
                              ),
                      })),
                    },
                  ]
                : []),
              {
                title: "Open in Browser",
                icon: faWindow,
                handler: () =>
                  window.open(url || "", "_blank", "noopener,noreferrer"),
              },
            ]}
          >
            <IconButton icon={faEllipsisV} iconSize={20} />
          </Menu>
        </div>
      </header>
      <div
        className={styles.viewer__body}
        // style={{
        //   height: `calc(100% - var(--header) * ${
        //     content.mediaType === MediaTypeEnum.Image ? 1 : 2
        //   })`,
        // }}
      >
        <Frame {...content} contentFrom={props?.contentFrom} />
        <Thumbnails />
      </div>
      <Footer
        content={{
          ...content,
          contentFrom: props?.contentFrom,
          versionId: content?.versionId,
        }}
      />
      {/* {content.mediaType == MediaTypeEnum.Image && (
        <Footer
          content={{
            ...content,
            contentFrom: props?.contentFrom,
            versionId: content?.versionId,
          }}
        />
      )} */}
    </Fragment>
  );
};

export default Viewer;

const Frame = (props: ContentFragment) => {
  const { token } = useUser();
  const { slug: tenant } = useTenant();

  const {
    mediaType,
    url,
    previewUrl,
    folderId,
    versionId,
    _id: mediaId,
  } = props;
  const [isNotionLink, isPublic] = url?.includes("notion.site")
    ? [true, true]
    : url?.includes("notion.so")
      ? [true, false]
      : [false, false];
  const [recordMap, setRecordMap] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const { id: spaceId } = useSpace();
  const { slug: roomId } = useRoom();

  useEffect(() => {
    setLoading(true); // Start loading whenever mediaType changes
    setError(null); // Clear any previous errors
    setRecordMap(null); // Reset recordMap for a fresh fetch

    if (mediaType === MediaTypeEnum.Link && isNotionLink) {
      const fetchNotionPage = async (
        pageId: string,
        accessType: "public" | "private",
      ) => {
        try {
          const resp = await addons.get(
            `/notion/page/${pageId}/data/${accessType}`,
            {
              headers: {
                Authorization: token,
                Tenant: tenant,
              },
              params: {
                accessFrom: "archive",
                space: spaceId || "",
                room: roomId || "",
                shelfId: folderId || "",
                mediaVersionId: versionId || "",
                mediaId: mediaId || "",
              },
            },
          );
          const recordMap = resp?.data?.data;
          setRecordMap(recordMap);
        } catch (err) {
          console.error("Error fetching Notion page:", err);
          setError(err as any);
        } finally {
          setLoading(false); // Stop loading after fetch completes
        }
      };

      if (isPublic) {
        const pageId = extractNotionPageId(url, "public");
        pageId ? fetchNotionPage(pageId, "public") : setLoading(false);
      } else if (!isPublic && previewUrl) {
        const pageId = extractNotionPageId(previewUrl, "private");
        pageId ? fetchNotionPage(pageId, "private") : setLoading(false);
      } else {
        setLoading(false);
      }
    } else {
      // Stop loading immediately for non-Notion links or other media types
      setLoading(false);
    }
  }, [
    mediaType,
    isNotionLink,
    isPublic,
    url,
    tenant,
    token,
    previewUrl,
    spaceId,
    roomId,
    folderId,
    versionId,
    mediaId,
  ]);

  if (loading) {
    return <div className={styles.loadingIndicator}>Loading...</div>;
  }

  if (error) {
    console.error("Error fetching content:", error);
    return <ExternalLink {...props} />;
  }

  // Render appropriate component based on mediaType
  switch (mediaType) {
    case MediaTypeEnum.Video:
      return <Video {...props} />;
    case MediaTypeEnum.Image:
      return <Image {...props} />;
    case MediaTypeEnum.Link:
      if (isNotionLink && recordMap) {
        return <NotionPreview blocks={recordMap} loading={loading} />;
      } else {
        return <ExternalLink {...props} />;
      }
    case MediaTypeEnum.File:
      return <Document {...props} />;
    case MediaTypeEnum.Audio:
      return <Audio {...props} />;
    default:
      if (!loading && url) return <ExternalLink {...props} />;
  }
};

const extractNotionPageId = (
  url: string,
  pageType: "public" | "private",
): string | null => {
  if (pageType === "public") {
    const regex = /notion\.site\/(?:.*-)?([a-zA-Z0-9\-]+)/;
    const match = url.match(regex);

    return match ? match[1] : null; // Return the ID if found, otherwise return null
  } else {
    const params = new URLSearchParams(url.split("?")[1]);
    const pId = params.get("pId");
    const wId = params.get("wId"); // might need later
    // console.log(pId, wId);
    return pId || null;
  }
};

export const useModal = () => {
  const [modal, setModal] = useState(false);
  const [content, setContent] = useState<ContentFragment | null>(null);

  const showModal = (content: ContentFragment | null) => {
    setModal(true);
    setContent(content);
  };

  /** To hide modal on clicking outside or clicking on the close button */
  const hideModal = () => {
    setModal(false);
    setContent(null);
  };

  return {
    content,
    show: modal,
    onShow: showModal,
    onHide: hideModal,
  };
};
