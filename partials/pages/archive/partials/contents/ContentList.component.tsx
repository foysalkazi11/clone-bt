import React, { useEffect, useRef, useState } from "react";
import Avatar from "@atomic/atoms/Avatar/Avatar.component";
import Icon from "@atomic/atoms/Icon/Icon.component";
import IconButton from "@atomic/atoms/IconButton/IconButton.component";
import Menu from "@atomic/atoms/Menu/Menu.component";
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
} from "@fortawesome/pro-light-svg-icons";
import {
  ContentsQuery,
  LinkTypeEnum,
  MediaContentFragment,
  MediaTypeEnum,
  MediaWithVersionFragment,
} from "@type/graphql";
import { FILE_TYPE_ICONS } from "data/icons";
import Link from "next/link";
import routes from "routes";
import styles from "./ContentList.module.scss";
import { useMediaQuery } from "hooks/interface/useMediaQuery";
import useNavigation from "hooks/useNavigation";
import { useSpace } from "context/Space.context";
import useShelf, { useShelves } from "hooks/api/useShelf";
import createNumArray from "utils/arrar/createNumArray";
import { Skeleton } from "@atomic/atoms/Skeleton/Skeleton.component";
import {
  useParams,
  usePathname,
  useRouter,
  useSearchParams,
} from "next/navigation";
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

export type Content = MediaContentFragment;
//type Content = MediaDataType;

interface ContentListProps {
  loading: boolean;
  contents: MediaWithVersionFragment[];
  observer: (node: any) => (() => void | undefined) | undefined;
  contentFrom?: "archive" | "pageContent";
  onAvatarClick?: (value: string) => void;
  onFileIconClick?: (value: string, mediaType: MediaTypeEnum) => void;
  toggleShelf?: any;
}
const ContentList = (props: ContentListProps) => {
  const {
    contents = [],
    loading,
    contentFrom,
    onAvatarClick = () => {},
    onFileIconClick = () => {},
    toggleShelf,
  } = props;
  const { id: spaceId, isHome } = useSpace();
  const params = useParams<{
    archiveId: string;
    space: string;
    spaceType: string;
    tenant: string;
    room: string;
    meetup: string;
  }>();
  const navigation = useNavigation();
  const modal = useModal();
  const shelves = useShelves();
  // const toggleShelf = useShelf(shelves);
  const isMobile = useMediaQuery("sm");
  const router = useRouter();
  const pathname = usePathname();
  const isRoom = params?.room !== "room";
  const isMeetup = params?.meetup ? params?.meetup !== "meetup" : false;
  const navigate = useNavigation();
  const searchParams: any = useSearchParams();
  const paramsMediaId = searchParams.get("mediaId");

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

  return (
    <section className={styles.contentContainer}>
      <Viewer {...modal} contentFrom={contentFrom} />
      {loading ? (
        <ImageLoading />
      ) : (
        contents.map((entity, index) => {
          const media = entity.mediaInfo!;
          const {
            _id,
            name,
            type,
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
                  onClick={() =>
                    contentFrom === "archive" &&
                    router.push(
                      navigate.toSpace(
                        {
                          page: "archive",
                          extension: [params?.archiveId, "details", entity._id],
                          queryParams: paramsMediaId
                            ? {
                                [SearchParams.MEDIA_ID]: paramsMediaId,
                              }
                            : {},
                        },
                        isRoom,
                        isMeetup,
                      ),
                    )
                  }
                />
              </TippyTooltip>
              <img
                onClick={() =>
                  contentFrom === "archive"
                    ? router.push(
                        `${pathname}?${SearchParams.MEDIA_ID}=${entity._id}`,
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
                      size="1.0000rem"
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

                  <span>
                    <Link
                      href={
                        contentFrom === "archive"
                          ? navigation.toSpace(
                              {
                                page: "archive",
                                extension: [
                                  params?.archiveId,
                                  "comments",
                                  `${linkType === LinkTypeEnum.Blog ? `blogId_${blogId}` : `mediaId_${_id}`}`,
                                ],
                                queryParams: paramsMediaId
                                  ? {
                                      [SearchParams.MEDIA_ID]: paramsMediaId,
                                    }
                                  : {},
                              },
                              isRoom,
                              isMeetup,
                            )
                          : navigation.toSpace(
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
                            )
                      }
                      // className="mr-1"
                    >
                      <IconButton
                        variant="fade"
                        icon={
                          contentFrom === "archive"
                            ? faCommentLines
                            : faBarsStaggered
                        }
                        size={20}
                        iconSize={16}
                      />
                    </Link>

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
                                url: navigation.toSpace({
                                  page: routes.library.contents,
                                  space: spaceInfo?.slug,
                                  queryParams: {
                                    [SearchParams.MESSAGE_SHARE_POINTER]: _id,
                                  },
                                }),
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
                        ...(params.archiveId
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
                                          params.archiveId,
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
                                        shelfVersionId: params.archiveId,
                                      },
                                    },
                                  });
                                },
                              },
                            ]
                          : []),
                      ]}
                    >
                      <IconButton
                        variant="fade"
                        icon={faEllipsisV}
                        size={20}
                        iconSize={16}
                      />
                    </Menu>
                  </span>
                </div>
                {isMobile && (
                  <p className={styles.image__createDate}>{timestamp}</p>
                )}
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

// export function getImage(media: Content) {
//   return {
//     thumbnail: media?.customThumbnail || media?.image || "",
//     icon:
//       media?.linkMetaData?.platform?.favicon ||
//       `/icons/${
//         FILE_TYPE_ICONS[
//           media?.mediaType === MediaTypeEnum.File
//             ? media?.type?.replace("application/", "") ||
//               getFileExtension(media?.url || media?.name || "unknown")
//             : media?.mediaType
//         ]
//       }.svg`,
//   };
// }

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
const ImageLoading = () =>
  createNumArray(10).map((num) => <ImageSkeleton key={num} />);
