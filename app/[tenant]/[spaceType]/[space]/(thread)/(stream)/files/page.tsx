"use client";

import IconButton from "@atomic/atoms/IconButton/IconButton.component";
import Actionbar from "@atomic/organism/Actionbar/Actionbar.component";
import {
  faArrowDownArrowUp,
  faCommentLines,
  faEllipsisV,
  faFolders,
  faInfo,
  faSearch,
  faTrash,
} from "@fortawesome/pro-light-svg-icons";
import { faShelves } from "@fortawesome/pro-regular-svg-icons";
import Link from "next/link";
import React, { Fragment, useMemo } from "react";
import { useApolloClient, useQuery } from "@apollo/client";

import styles from "./page.module.scss";
import Avatar from "@atomic/atoms/Avatar/Avatar.component";
import { GET_FILES } from "@graphql/files.graphql";
import { useSpace } from "context/Space.context";
import { FilesQuery, MediaTypeEnum } from "@type/graphql";
import Icon from "@atomic/atoms/Icon/Icon.component";
import getDateDistance from "utils/date/getDateDistance";
import { useMediaQuery } from "hooks/interface/useMediaQuery";
import { useRoom } from "context/Room.context";
import Menu from "@atomic/atoms/Menu/Menu.component";
import useShelf from "hooks/api/useShelf";
import {
  notificationLoading,
  notificationUpdate,
} from "@atomic/atoms/Notification.component";
import useIntersectionObserver from "hooks/interface/useIntersectionObserver";
import useModal from "@atomic/organism/Threads/hooks/useModal";
import { TModal } from "@atomic/organism/Threads/Space/SpaceThread.types";
import MediaModal from "@atomic/molecules/Modal/Media/MediaModal.component";
import { FILE_TYPE_ICONS } from "data/icons";
import useNavigation from "hooks/useNavigation";
import { SearchParams } from "@atomic/organism/Threads/types/enums";
import routes from "routes";
import { GET_ARCHIVES } from "@graphql/archive.graphql";
import { ImageLoading } from "./partials/Skeleton.component";

type Media = FilesQuery["listUserFileBundle"]["mediaData"][number]["media"];

const Files = () => {
  const { id } = useSpace();
  const { slug: room } = useRoom();
  const navigation = useNavigation();

  const { data, loading, fetchMore } = useQuery(GET_FILES, {
    variables: {
      input: {
        limit: 10,
        space: id,
        room,
        nextToken: null,
      },
    },
  });

  const onFetchMore = () => {
    // if (loading || !data) return;
    // const hasMoreData = fetched !== total && fetched <= total;
    // if (data.listUserFileBundle) {
    //   fetchMore({ variables: { page: page + 1 } });
    // }
  };

  const observer = useIntersectionObserver(onFetchMore);

  const { data: archiveData } = useQuery(GET_ARCHIVES, {
    variables: { spaceId: id },
    skip: !id,
  });
  const client = useApolloClient();
  const addToShelf = useShelf();

  const folders = useMemo(() => {
    return archiveData?.getAllSpaceArchives.length
      ? archiveData.getAllSpaceArchives
      : [];
  }, [archiveData?.getAllSpaceArchives]);
  const handleAddToFolder = async ({
    files,
    blogs,
    archiveId,
  }: {
    files?: string[] | undefined;
    blogs?: string[] | undefined;
    archiveId: string;
  }) => {
    const toastId = notificationLoading();
    try {
      // @ts-ignore
      await addToShelf({ files, archiveId, spaceId: id });
      await client.writeQuery({
        query: GET_ARCHIVES,
        variables: { spaceId: id },
        data: {
          getAllSpaceArchives:
            archiveData?.getAllSpaceArchives.map((archive) =>
              archive._id === archiveId
                ? {
                    ...archive,
                    files: archive?.files?.includes(files?.[0] || "")
                      ? archive.files?.filter(
                          (file) => file !== files?.[0] || "",
                        )
                      : [...(archive.files || []), ...(files || [])],
                  }
                : archive,
            ) || [],
        },
      });
      notificationUpdate(toastId, "Updated successfully");
    } catch (error) {
      notificationUpdate(toastId, "Update failed", "error");
    }
  };

  const modal = useModal();
  const isMobile = useMediaQuery("sm");

  return (
    <Fragment>
      <MediaModal {...modal} />
      <Actionbar title="Files">
        <IconButton variant="outline" icon={faSearch} />
      </Actionbar>
      <div className={styles.wrapper}>
        <header className={styles.actions}>
          <span>{data?.listUserFileBundle.mediaData.length} Results</span>
          <button className={styles.actions__sort}>
            <Icon icon={faArrowDownArrowUp} size={15} /> Sort
          </button>
        </header>
        <section className={styles.images}>
          {loading ? (
            <ImageLoading />
          ) : (
            data?.listUserFileBundle.mediaData.map((item) => {
              const { _id, senderInfo, roomInfo, spaceInfo, createdAt, media } =
                item;
              const { thumbnail, icon } = getImage(media);
              const timestamp = createdAt && getDateDistance(+createdAt);
              return (
                <figure
                  key={_id + media.url + Math.random()}
                  className={styles.image}
                >
                  <IconButton
                    variant="white"
                    icon={faInfo}
                    className={styles.image__info}
                    size={20}
                    iconSize={14}
                    title={spaceInfo?.name!}
                  />
                  <img
                    onClick={() => getDetails(media, modal.onShow)}
                    src={thumbnail}
                    alt=""
                  />
                  <figcaption>
                    <h6>
                      <Icon size={20}>{icon}</Icon>
                      {media.name}
                    </h6>
                    <div
                      className={
                        styles[
                          `image__caption--${isMobile ? "mobile" : "desktop"}`
                        ]
                      }
                    >
                      <Avatar
                        src={senderInfo?.image}
                        size="1.6rem"
                        className="mr-10"
                      />
                      {!isMobile && <p>{timestamp}</p>}
                      <span>
                        <Link
                          href={navigation.toSpace({
                            page: routes.library.files,
                            space: spaceInfo?.slug,
                            spaceType: spaceInfo?.spaceType,
                            queryParams: {
                              [SearchParams.MESSAGE_POINTER]: _id,
                            },
                          })}
                          className="mr-5"
                        >
                          <IconButton
                            variant="white"
                            icon={faCommentLines}
                            size={25}
                            iconSize={16}
                          />
                        </Link>

                        <Menu
                          items={[
                            ...(folders?.length
                              ? [
                                  {
                                    title: "Add to Shelf",
                                    icon: faShelves,
                                    submenu: folders.map((folder) => ({
                                      title: folder.archiveName,
                                      icon: faFolders,
                                      iconColor: folder.files?.includes(
                                        _id || "",
                                      )
                                        ? "#fe5d1f"
                                        : "",
                                      handler: () =>
                                        handleAddToFolder({
                                          files: [_id!],
                                          archiveId: folder._id,
                                        }),
                                    })),
                                  },
                                ]
                              : []),
                            {
                              title: "Delete",
                              icon: faTrash,
                              handler: () => {},
                            },
                          ]}
                        >
                          <IconButton
                            icon={faEllipsisV}
                            size={25}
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
      </div>
    </Fragment>
  );
};

export default Files;

function getImage(media: Media): {
  thumbnail: string;
  icon: string;
} {
  const { mediaType: type } = media;
  if (type === MediaTypeEnum.Image) {
    return { thumbnail: media.url!, icon: "gallery" };
  } else if (type === MediaTypeEnum.File) {
    return {
      thumbnail: `/icons/${FILE_TYPE_ICONS[media.type!]}.svg`,
      icon: FILE_TYPE_ICONS[media.type!],
    };
  } else if (type === MediaTypeEnum.Link) {
    return { thumbnail: media.image ?? "", icon: "audio" };
  } else {
    return { thumbnail: media.image!, icon: "unknown" };
  }
}

const getDetails = (media: Media, onShow: (modal: TModal) => void) => {
  const { name, url = "", type, mediaType } = media;

  if (mediaType === MediaTypeEnum.Image) {
    onShow({ image: url ?? "" });
  } else if (mediaType === MediaTypeEnum.File) {
    onShow({
      file: {
        url: url ?? "",
        name: name ?? "",
        type: type ?? "",
      },
    });
  } else if (mediaType === MediaTypeEnum.Link) {
    window.open(url!, "_blank");
  }
};
