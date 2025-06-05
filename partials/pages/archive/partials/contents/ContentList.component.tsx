import React, { useEffect, useRef, useState } from "react";
import Avatar from "@atomic/atoms/Avatar/Avatar.component";
import Icon from "@atomic/atoms/Icon/Icon.component";
import IconButton from "@atomic/ui/button/icon/IconButton.component";
import Menu from "@atomic/ui/button/menu/Menu.component";
import { SearchParams } from "@atomic/organism/Threads/types/enums";
import {
  faInfo,
  faCommentLines,
  faFolders,
  faTrash,
  faEllipsisV,
  faBarsStaggered,
  faClipboard,
  faArrowDownToLine,
  faPencil,
  faComment,
} from "@fortawesome/pro-regular-svg-icons";
import {
  CommentIconEnum,
  MediaContentFragment,
  MediaDataType,
  MediaTypeEnum,
  MediaWithVersionFragment,
} from "@type/graphql";
import Link from "next/link";
import routes from "routes";
import styles from "./ContentList.module.scss";
import { useMediaQuery } from "hooks/interface/useMediaQuery";
import useNavigation from "hooks/useNavigation";
import { useSpace } from "context/Space.context";
import { useShelves } from "hooks/api/useShelf";
import createNumArray from "utils/arrar/createNumArray";
import { Skeleton } from "@atomic/atoms/Skeleton/Skeleton.component";
import { useParams, useRouter, useSearchParams } from "next/navigation";
import getFileExtension from "utils/string/getFileExtension";
import TippyTooltip from "library/tippy";
import getUserName from "utils/string/userName";
import Viewer, { useModal } from "@atomic/molecules/Docviewer/Viewer.component";
import { getPlaceholderImage } from "utils/image/getImage";
import notification from "library/notification";
import getLocaleDateString from "utils/date/getLocaleDateString";
import { useMutation } from "@apollo/client";
import { DELETE_MEDIA } from "@graphql/shelf.graphql";
import { getImage } from "@atomic/templates/contents/ContentList.component";
import getDateAgo from "utils/date/getDateAgo";
import { parseISO } from "date-fns";
import MediaRollOverInfo from "@atomic/organism/MediaInfo/MediaInfo.organism";
import IconWithVariant from "@atomic/ui/button/icon/IconWithVariant";
import {
  faComment as faCommentSolid,
  faCommentLines as faCommentLinesSolid,
} from "@fortawesome/pro-solid-svg-icons";
import addContentToStream from "utils/storage/addContentToStream";

export type Content = MediaContentFragment;
//type Content = MediaDataType;

interface ContentListProps {
  /** Archive Id from the parent component */
  inheritArchiveId?: string;
  loading: boolean;
  contents: MediaWithVersionFragment[];
  observer: (node: any) => (() => void | undefined) | undefined;
  contentFrom?: "archive" | "pageContent";
  onAvatarClick?: (value: string) => void;
  onFileIconClick?: (value: string, mediaType: MediaTypeEnum) => void;
  onToggleCommentPanel?: (shelfId: string, mediaId: string) => void;
  toggleShelf?: any;
  className?: string;
}
const ContentList = (props: ContentListProps) => {
  const {
    inheritArchiveId,
    contents = [],
    loading,
    contentFrom,
    onAvatarClick = () => {},
    onFileIconClick = () => {},
    toggleShelf,
    className = "grid grid-cols-3 gap-3",
    onToggleCommentPanel = () => {},
  } = props;
  const params = useParams<
    Params & {
      shelfId: string;
    }
  >();
  const router = useRouter();
  const navigation = useNavigation();
  const searchParams = useSearchParams();

  const modal = useModal();
  const { id: spaceId, isHome } = useSpace();
  const shelves = useShelves();
  // const toggleShelf = useShelf(shelves);
  const isMobile = useMediaQuery("sm");
  const isRoom = params?.room !== "room";
  const isMeetup = params?.meetup ? params?.meetup !== "meetup" : false;
  const navigate = useNavigation();

  const [deleteMedia] = useMutation(DELETE_MEDIA, {
    update: (cache, { data }) => {
      if (!data) return;
      cache.evict({ id: `MediaVersion:${data.removeAVersionFromShelf}` });
    },
  });

  const addMediaToShelf = React.useCallback(
    (media: Content, shelveId: string, isExist: boolean) => {
      const { _id, spaceInfo, createdAt } = media;

      if (isExist) {
        notification("info", "Media already exists");
      } else {
        toggleShelf(
          {
            files: [
              {
                _id: _id!,
                mediaType: media.mediaType,
                spaceId: spaceInfo?._id || "",
                createdAt,
                // roomId: roomInfo?._id,
                url: media.url,
                name: media.name,
                // title: media.name || "",
                image: media.image || "",
              },
            ],
            archiveId: shelveId,
            spaceId,
          },
          "ADD",
          [media],
        );
      }
    },
    [spaceId, toggleShelf],
  );

  const id = inheritArchiveId || searchParams.get("shelfId") || params.shelfId;

  return (
    <section className={`grid ${className}`}>
      <Viewer {...modal} contentFrom={contentFrom} />
      {loading ? (
        <ImageLoading />
      ) : (
        contents.map((entity, index) => {
          const media = entity.mediaInfo!;
          const status = entity.commentStatus;
          //@ts-ignore
          const archiveId = id || entity?.shelfVersion?._id;
          // console.log(archiveId);
          const {
            _id,
            name,
            url,
            mediaType,
            senderInfo,
            spaceInfo,
            createdAt,
            linkType,
            blogId,
            linkMetaData,
          } = media;
          const { thumbnail, icon } = getImage(media);
          const timestamp = createdAt && getDateAgo(parseISO(createdAt));
          const dateDetails =
            createdAt && getLocaleDateString(new Date(createdAt || ""));
          const isLastItem = index + 1 === contents.length;
          const userName = getUserName(senderInfo);
          return (
            <figure
              key={_id + media.url + Math.random()}
              ref={isLastItem ? props.observer : undefined}
              className={styles.image}
            >
              <TippyTooltip
                interactive={true}
                arrow={false}
                content={
                  <MediaRollOverInfo
                    thumbnail={thumbnail || getPlaceholderImage()}
                    name={name || ""}
                    media={media as MediaDataType}
                  />
                }
              >
                <IconButton
                  variant="white"
                  icon={faInfo}
                  className={styles.image__info}
                  size={20}
                  iconSize={14}
                  title={spaceInfo?.name!}
                />
              </TippyTooltip>
              <img
                onClick={() =>
                  contentFrom === "archive"
                    ? router.push(
                        navigation.toSpace({
                          keepContext: true,
                          keepConversationContext: true,
                          page: routes.library.shelves,
                          extension: [archiveId, "media", entity._id],
                        }),
                      )
                    : getDetails(media, modal.onShow)
                }
                src={thumbnail || getPlaceholderImage()}
                alt=""
              />
              <figcaption>
                <div className="flex items-center">
                  {mediaType === MediaTypeEnum.Link &&
                  linkMetaData?.platform?.favicon ? (
                    !isEmoji(linkMetaData?.platform?.favicon) ? (
                      <img
                        src={linkMetaData?.platform?.favicon}
                        alt={linkMetaData?.platform?.name!}
                        className={styles.image__linkImage}
                      />
                    ) : (
                      <span className={styles.image__linkImage}>
                        {/* If the favicon is not an image, display it as text (emoji) */}
                        {linkMetaData?.platform?.favicon}
                      </span>
                    )
                  ) : (
                    <Icon
                      size={20}
                      className="mr-1"
                      onClick={() =>
                        onFileIconClick(
                          getFileExtension(media?.url || ""),
                          mediaType,
                        )
                      }
                    >
                      {icon}
                    </Icon>
                  )}

                  <MediaHeading name={media.name || ""} />
                </div>

                <div
                  className={
                    styles[`image__caption--${isMobile ? "mobile" : "desktop"}`]
                  }
                >
                  <div className="flex items-center">
                    <Avatar
                      src={senderInfo?.image}
                      size="1rem"
                      className="mr-2"
                      userName={userName || ""}
                      avatarClick={() => onAvatarClick(senderInfo?._id || "")}
                    />
                    <TippyTooltip content={dateDetails}>
                      <p className={styles[`image__caption__date`]}>
                        {timestamp}
                      </p>
                    </TippyTooltip>
                  </div>

                  <span className="flex items-center">
                    {contentFrom === "pageContent" ? (
                      <Icon
                        icon={faBarsStaggered}
                        size={16}
                        onClick={() =>
                          router.push(
                            navigation.toSpace(
                              {
                                page: routes.library.contents,
                                space: spaceInfo?.slug,
                                spaceType: spaceInfo?.spaceType,
                                queryParams: {
                                  [SearchParams.MESSAGE_POINTER]: _id,
                                },
                              },
                              isRoom,
                              isMeetup,
                            ),
                          )
                        }
                      />
                    ) : (
                      <IconWithVariant
                        {...getIcon(status!, contentFrom)}
                        className="text-primary"
                        fontSize={16}
                        onClick={() => {
                          onToggleCommentPanel(archiveId, entity._id);
                        }}
                      />
                    )}
                    <Menu
                      items={[
                        ...(shelves?.length
                          ? [
                              {
                                title: "Add to Shelf",
                                icon: faFolders,
                                submenu: shelves.map(
                                  ({ archiveInfo: folder }) => ({
                                    title: folder.archiveName,
                                    icon: faFolders,
                                    isSelected: folder.files?.includes(
                                      _id || "",
                                    ),
                                    handler: () =>
                                      addMediaToShelf(
                                        media,
                                        folder?._id,
                                        folder.files?.includes(
                                          _id || "",
                                        ) as boolean,
                                      ),
                                  }),
                                ),
                              },
                            ]
                          : []),
                        ...(isHome
                          ? []
                          : [
                              {
                                icon: faBarsStaggered,
                                title: "Add To Stream",
                                handler: () => {
                                  const uid = addContentToStream(media);
                                  router.push(
                                    navigation.toSpace({
                                      page: isMeetup
                                        ? routes.library_meetup.stream
                                        : routes.library.stream,
                                      space: spaceInfo?.slug,
                                      queryParams: {
                                        [SearchParams.MESSAGE_SHARE_POINTER]:
                                          uid,
                                      },
                                      keepContext: true,
                                    }),
                                  );
                                },
                                // url: navigation.toSpace({
                                //   page: routes.library.stream,
                                //   space: spaceInfo?.slug,
                                //   queryParams: {
                                //     [SearchParams.MESSAGE_SHARE_POINTER]: _id,
                                //   },
                                // }),
                              },
                            ]),
                        media.mediaType === MediaTypeEnum.Link
                          ? {
                              icon: faClipboard,
                              title: "Copy Link",
                              handler() {
                                navigator.clipboard.writeText(media.url ?? "");
                              },
                            }
                          : {
                              icon: faArrowDownToLine,
                              title: "Download",
                              url: media?.downloadUrl || media.url || "",
                              downloadable: true,
                            },
                        ...(archiveId
                          ? [
                              {
                                title: "Edit",
                                icon: faPencil,
                                handler: () =>
                                  router.push(
                                    navigate.toSpace(
                                      {
                                        page: "archive",
                                        extension: [
                                          archiveId,
                                          "edit",
                                          entity._id,
                                        ],
                                      },
                                      isRoom,
                                      isMeetup,
                                    ),
                                  ),
                              },
                              {
                                title: "Remove",
                                icon: faTrash,
                                handler: () => {
                                  deleteMedia({
                                    variables: {
                                      input: {
                                        mediaVersionId: entity._id,
                                        shelfVersionId: archiveId,
                                      },
                                    },
                                  });
                                },
                              },
                            ]
                          : []),
                      ]}
                    >
                      <Icon icon={faEllipsisV} size={16} className="ml-1" />
                    </Menu>
                  </span>
                </div>
                {/* {isMobile && (
                  <p className={styles.image__createDate}>{timestamp}</p>
                )} */}
              </figcaption>
            </figure>
          );
        })
      )}
    </section>
  );
};

export default ContentList;

function MediaHeading({ name }: { name: string }) {
  const headingRef = useRef<HTMLHeadingElement>(null);
  const [isTruncatedHeading, setIsTruncatedHeading] = useState(false);

  useEffect(() => {
    const element = headingRef.current;

    if (!element) return;

    const checkIfTruncated = () => {
      setIsTruncatedHeading(element.scrollWidth > element.clientWidth);
    };

    // Initial check
    checkIfTruncated();

    // Observe changes in size to re-check truncation
    const resizeObserver = new ResizeObserver(checkIfTruncated);
    resizeObserver.observe(element);

    // Clean up the observer on component unmount
    return () => {
      resizeObserver.disconnect();
    };
  }, [name]); // Re-run effect if the name changes

  return (
    <TippyTooltip content={isTruncatedHeading ? name : ""}>
      <h6
        // style={{ width: "100%" }}
        // className="truncate line-clamp-one"
        ref={headingRef}
      >
        {name}
      </h6>
    </TippyTooltip>
  );
}

const getDetails = (content: Content, onShow: (content: Content) => void) => {
  if (content.mediaType === MediaTypeEnum.Blog) {
    return window.open(content.url, "_blank");
  }
  onShow(content);
};

export const ImageSkeleton = () => {
  return (
    <div className={styles.gridSkeleton}>
      <Skeleton className={styles.gridSkeleton__image} />
      <div className={styles.gridSkeleton__content}>
        <Skeleton line={1} width={"50%"} />
        <Skeleton line={1} width={"75%"} />
      </div>
    </div>
  );
};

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

function getIcon(
  status: CommentIconEnum,
  contentFrom: ContentListProps["contentFrom"],
) {
  // if (contentFrom === "pageContent") return faBarsStaggered;

  switch (status) {
    case CommentIconEnum.NoComment:
      return { regular: faComment, hover: faCommentSolid };
    case CommentIconEnum.Comment:
      return { regular: faCommentLines, hover: faCommentLinesSolid };
    case CommentIconEnum.NotSeenComment:
      return { regular: faCommentLines, hover: faCommentLinesSolid };
    default:
      return { regular: faComment, hover: faCommentSolid };
  }
}
const ImageLoading = () =>
  createNumArray(10).map((num) => <ImageSkeleton key={num} />);
