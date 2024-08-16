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
} from "@fortawesome/pro-light-svg-icons";
import { ContentsQuery, MediaTypeEnum } from "@type/graphql";
import { FILE_TYPE_ICONS } from "data/icons";
import Link from "next/link";
import routes from "routes";
import getDateDistance from "utils/date/getDateDistance";
import styles from "./ContentList.module.scss";
import { useMediaQuery } from "hooks/interface/useMediaQuery";
import useNavigation from "hooks/useNavigation";
import { useSpace } from "context/Space.context";
import useShelf, { useShelves } from "hooks/api/useShelf";
import createNumArray from "utils/arrar/createNumArray";
import { Skeleton } from "@atomic/atoms/Skeleton/Skeleton.component";
import useStream from "hooks/api/useStream";
import { useParams, useRouter } from "next/navigation";
import getFileExtension from "utils/string/getFileExtension";
import TippyTooltip from "library/tippy";
import MediaRollOverInfo from "./partials/MediaRollOverInfo.component";
import getUserName from "utils/string/userName";
import { capitalizeFirstLetter } from "utils/string/capitalizeFirstLetter";
import getLocaleDateString from "utils/date/getLocaleDateString";
import Viewer, { useModal } from "@atomic/molecules/Docviewer/Viewer.component";
import { getPlaceholderImage } from "utils/image/getImage";

type Content = ContentsQuery["listUserFileBundle"]["mediaData"][number];
interface ContentListProps {
  loading: boolean;
  contents: Content[];
  observer: (node: any) => (() => void | undefined) | undefined;
  contentFrom?: "archive" | "pageContent";
  onAvatarClick?: (value: string) => void;
  onFileIconClick?: (value: string, mediaType: MediaTypeEnum) => void;
}
const ContentList = (props: ContentListProps) => {
  const {
    contents,
    loading,
    contentFrom,
    onAvatarClick = () => {},
    onFileIconClick = () => {},
  } = props;
  const { id: spaceId, isHome } = useSpace();
  const params = useParams<{
    archiveId: string;
    space: string;
    spaceType: string;
    tenant: string;
  }>();
  const navigation = useNavigation();
  const modal = useModal();
  const shelves = useShelves();
  const toggleShelf = useShelf(shelves);
  const { addToStream } = useStream();
  const isMobile = useMediaQuery("sm");
  const router = useRouter();

  return (
    <section className={styles.contentContainer}>
      <Viewer {...modal} />
      {loading ? (
        <ImageLoading />
      ) : (
        contents.map((media, index) => {
          const {
            _id,
            senderInfo,
            roomInfo,
            spaceInfo,
            createdAt,
            //media,
            modifiedAt,
          } = media;
          const { name, hash, type, url, mediaType } = media;
          const { thumbnail, icon } = getImage(media);
          const timestamp = createdAt && getDateDistance(createdAt);
          const isLastItem = index + 1 === contents.length;
          const userName = getUserName(senderInfo);

          return (
            <figure
              key={_id + media.url + Math.random()}
              ref={isLastItem ? props.observer : undefined}
              className={styles.image}
            >
              <TippyTooltip
                arrow={false}
                content={
                  <MediaRollOverInfo
                    thumbnail={thumbnail || getPlaceholderImage()}
                    name={name || ""}
                    info={[
                      { Size: media?.size || "" },
                      {
                        Formate: capitalizeFirstLetter(
                          mediaType?.toLowerCase() || "",
                        ),
                      },
                      {
                        "Date Added": getLocaleDateString(
                          new Date(createdAt || ""),
                        ),
                      },
                      {
                        "Date Modified": getLocaleDateString(
                          new Date(modifiedAt || createdAt || ""),
                        ),
                      },
                      {
                        "Date Created": getLocaleDateString(
                          new Date(createdAt || ""),
                        ),
                      },
                      { "Added by": userName },
                    ]}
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
                    router.push(`${params?.archiveId}/details/${_id}`)
                  }
                />
              </TippyTooltip>
              <img
                onClick={() => getDetails(media, modal.onShow)}
                src={thumbnail || getPlaceholderImage()}
                alt=""
              />
              <figcaption>
                <div className="flex ai-center">
                  <Icon
                    size={20}
                    className="mr-5"
                    onClick={() =>
                      onFileIconClick(
                        getFileExtension(media?.url || ""),
                        mediaType,
                      )
                    }
                  >
                    {icon}
                  </Icon>
                  <MediaHeading name={media.name || ""} />
                </div>

                <div
                  className={
                    styles[`image__caption--${isMobile ? "mobile" : "desktop"}`]
                  }
                >
                  <Avatar
                    src={senderInfo?.image}
                    size="1.6rem"
                    className="mr-10"
                    userName={userName || ""}
                    avatarClick={() => onAvatarClick(senderInfo?._id || "")}
                  />
                  {!isMobile && (
                    <p>
                      {timestamp === "less than a minute"
                        ? "Seconds ago"
                        : timestamp}
                    </p>
                  )}
                  <span>
                    <Link
                      href={
                        contentFrom === "archive"
                          ? `${params?.archiveId}/comments/${_id}`
                          : navigation.toSpace({
                              page: routes.library.contents,
                              space: spaceInfo?.slug,
                              spaceType: spaceInfo?.spaceType,
                              queryParams: {
                                [SearchParams.MESSAGE_POINTER]: _id,
                              },
                            })
                      }
                      // className="mr-5"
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
                                submenu: shelves.map((folder) => ({
                                  title: folder.archiveName,
                                  icon: faFolders,
                                  isSelected: folder.files?.includes(_id || ""),
                                  handler: () =>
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
                                            hash: media.hash || "",
                                            title: media.name || "",
                                            image: media.image || "",
                                          },
                                        ],
                                        archiveId: folder._id,
                                        spaceId,
                                      },
                                      "ADD",
                                      //@ts-ignore
                                      [media],
                                    ),
                                })),
                              },
                            ]
                          : []),
                        ...(isHome
                          ? []
                          : [
                              {
                                icon: faBarsStaggered,
                                title: "Add To Stream",
                                handler: () =>
                                  addToStream({
                                    content: "",
                                    space: spaceId,
                                    // files:
                                    //   media.mediaType === MediaTypeEnum.Image
                                    //     ? [
                                    //         {
                                    //           name,
                                    //           imageHash: hash,
                                    //           url: thumbnail,
                                    //         },
                                    //       ]
                                    //     : [],
                                    files:
                                      mediaType === MediaTypeEnum.File ||
                                      media.mediaType === MediaTypeEnum.Image
                                        ? [
                                            {
                                              name,
                                              type: type!,
                                              url: url!,
                                              image: media.image,
                                              downloadUrl: media.downloadUrl,
                                              imageHash: media.thumbnail,
                                              mediaType: media.mediaType,
                                            },
                                          ]
                                        : [],
                                    link:
                                      mediaType === MediaTypeEnum.Link
                                        ? media.url
                                        : "",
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
                                title: "Delete",
                                icon: faTrash,
                                handler: () =>
                                  toggleShelf(
                                    {
                                      files: [
                                        {
                                          name,
                                          type: type!,
                                          url: url!,
                                          image: media.image,
                                          downloadUrl: media.downloadUrl,
                                          imageHash: media.thumbnail,
                                          mediaType: media.mediaType,
                                        },
                                      ],
                                      archiveId: params.archiveId,
                                      spaceId,
                                    },
                                    "REMOVE",
                                  ),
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
    const element = headingRef?.current;

    if (element) {
      setIsTruncatedHeading(element.scrollWidth > element.clientWidth);
    }
  }, [name]); // Re-run effect if name changes

  return (
    <>
      {isTruncatedHeading ? (
        <TippyTooltip content={name}>
          <h6 className="truncate line-clamp-one" ref={headingRef}>
            {name}
          </h6>
        </TippyTooltip>
      ) : (
        <h6 className="truncate line-clamp-one" ref={headingRef}>
          {name}
        </h6>
      )}
    </>
  );
}

export function getImage(media: Content): {
  thumbnail: string;
  icon: string;
} {
  const type = media?.mediaType;
  if (!type) return { thumbnail: "", icon: "unknown" };
  if (type === MediaTypeEnum.Image) {
    return { thumbnail: media?.customThumbnail || media.url!, icon: "gallery" };
  } else if (type === MediaTypeEnum.File) {
    const fileIcon =
      FILE_TYPE_ICONS[media.type!] ||
      FILE_TYPE_ICONS[getFileExtension(media.url || "unknown")];
    return {
      thumbnail:
        media?.customThumbnail || media.thumbnail || `/icons/${fileIcon}.svg`,
      icon: fileIcon,
    };
  } else if (type === MediaTypeEnum.Link) {
    return {
      thumbnail: media?.customThumbnail || media.image || "",
      icon: "link",
    };
  } else if (type === MediaTypeEnum.Blog) {
    return {
      thumbnail:
        media?.customThumbnail || media.image || "/placeholder/blog.png",
      icon: "blog",
    };
  } else {
    return {
      thumbnail: media?.customThumbnail || media.image! || "",
      icon: "unknown",
    };
  }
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
const ImageLoading = () =>
  createNumArray(10).map((num) => <ImageSkeleton key={num} />);
