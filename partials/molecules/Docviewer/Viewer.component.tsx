/* eslint-disable jsx-a11y/alt-text */
/* eslint-disable react-hooks/rules-of-hooks */
"use client";
import React, { Fragment, useMemo, useState } from "react";
import IconButton from "@atomic/atoms/IconButton/IconButton.component";
import {
  faArrowDownToLine,
  faBarsStaggered,
  faEllipsisV,
  faShareNodes,
  faTimes,
} from "@fortawesome/pro-regular-svg-icons";
import Icon from "@atomic/atoms/Icon/Icon.component";
import { TModal } from "@atomic/organism/Threads/Space/SpaceThread.types";
import Modal from "../Modal/Modal.component";

import { FILE_TYPE_ICONS } from "data/icons";

import styles from "./Viewer.module.scss";
import { TFile } from "../Post/partials/File";
import Link from "next/link";
import getFileExtension from "utils/string/getFileExtension";

import ExternalLink from "./partials/ExternalLink";
import Audio from "./partials/Audio";
import Video from "./partials/Video";
import Unsupported from "./partials/Unsupported";
import Document from "./partials/Document";
import Image from "./partials/Image";
import { ContentsQuery, MediaTypeEnum } from "@type/graphql";
import useNavigation from "hooks/useNavigation";
import { useParams } from "next/navigation";
import { SearchParams } from "@atomic/organism/Threads/types/enums";
import routes from "routes";
import useShelf, { useShelves } from "hooks/api/useShelf";
import Menu from "@atomic/atoms/Menu/Menu.component";
import { faFolders, faWindow } from "@fortawesome/pro-light-svg-icons";
import { getImage } from "@atomic/templates/contents/ContentList.component";
import { GeneralViewerFooter as Footer } from "./partials/ViewerFooter";
export type ContentFragment =
  ContentsQuery["listUserFileBundle"]["mediaData"][number] & {
    contentFrom?: "archive" | "pageContent";
    versionId?: string;
  };

type ViewerProps = ReturnType<typeof useModal> & {
  contentFrom?: "archive" | "pageContent";
  onAddToShelf?: (
    folderId: string,
    fileId: string,
    file?: ContentFragment,
  ) => void;
};

const Viewer = (props: React.PropsWithChildren<ViewerProps>) => {
  const { show, onHide } = props;
  return (
    <Modal className={styles.viewer} show={show} hideModal={onHide}>
      <EmbedViewer {...props} />
    </Modal>
  );
};

export const EmbedViewer = (props: ViewerProps) => {
  const { content, show, onHide, onAddToShelf } = props;
  const params = useParams();
  const { toSpace } = useNavigation();
  const shelves = useShelves();
  const isRoom = params?.room !== "room";
  const isMeetup = params?.meetup !== "meetup";
  const toggleShelf = useShelf(shelves);

  if (!content) return;

  const { name, url, linkMetaData, mediaType } = content;
  const { icon } = getImage(content);
  return (
    <Fragment>
      <header className={styles.viewer__header}>
        <IconButton
          icon={faTimes}
          variant="outline"
          onClick={onHide}
          className="mr-10"
        />
        {mediaType === MediaTypeEnum.Link ? (
          <img
            src={linkMetaData?.platform?.favicon!}
            alt={linkMetaData?.platform?.name!}
            height={32}
            width={32}
            className="mr-10"
          />
        ) : (
          <Icon size={32} className="mr-10">
            {icon}
          </Icon>
        )}
        <h3 className={`truncate line-clamp-two`}>{name}</h3>
        <div className="flex ai-center">
          <IconButton
            style={{ marginRight: "0.5rem" }}
            iconSize={20}
            icon={faShareNodes}
            onClick={() => {
              navigator.share({
                text: url || "",
              });
            }}
          />
          {props?.contentFrom !== "archive" && (
            <Link
              href={toSpace(
                {
                  page: routes.library.contents,
                  space: content?.spaceInfo?.slug,
                  spaceType: content.spaceInfo?.spaceType,
                  queryParams: {
                    [SearchParams.MESSAGE_POINTER]: content?._id,
                  },
                },
                isRoom,
                isMeetup,
              )}
            >
              <IconButton
                style={{ marginRight: "0.5rem" }}
                iconSize={20}
                icon={faBarsStaggered}
              />
            </Link>
          )}
          {content.mediaType === MediaTypeEnum.Link ||
          content.mediaType === MediaTypeEnum.Blog ? null : (
            <Link href={url || ""} download>
              <IconButton icon={faArrowDownToLine} iconSize={20} />
            </Link>
          )}

          <Menu
            items={[
              ...(shelves?.length
                ? [
                    {
                      title: "Add to Shelf",
                      icon: faFolders,
                      submenu: shelves.map(({ archiveInfo: folder }) => ({
                        title: folder.archiveName,
                        icon: faFolders,
                        isSelected: folder.files?.includes(content?._id || ""),
                        handler: () =>
                          onAddToShelf
                            ? onAddToShelf(
                                folder._id,
                                content?._id || "",
                                content,
                              )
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
        style={{
          height: `calc(100% - var(--header) * ${
            content.mediaType === MediaTypeEnum.Image ? 1 : 2
          })`,
        }}
      >
        <Frame {...content} contentFrom={props?.contentFrom} />
      </div>
      {content.mediaType !== MediaTypeEnum.Image && (
        <Footer
          content={{
            ...content,
            contentFrom: props?.contentFrom,
            versionId: content?.versionId,
          }}
        />
      )}
    </Fragment>
  );
};

export default Viewer;

const Frame = (props: ContentFragment) => {
  const { mediaType } = props;

  if (mediaType === MediaTypeEnum.Video) return <Video {...props} />;
  else if (mediaType === MediaTypeEnum.Image) return <Image {...props} />;
  else if (mediaType === MediaTypeEnum.Link) return <ExternalLink {...props} />;
  else if (mediaType === MediaTypeEnum.File) return <Document {...props} />;
  else if (mediaType === MediaTypeEnum.Audio) return <Audio {...props} />;
  else return <Unsupported url={props.url} placeholder="opened file" />;
};

export const useModal = () => {
  const [modal, setModal] = useState(false);
  const [content, setContent] = useState<ContentFragment | null>(null);

  const showModal = (content: ContentFragment) => {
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
