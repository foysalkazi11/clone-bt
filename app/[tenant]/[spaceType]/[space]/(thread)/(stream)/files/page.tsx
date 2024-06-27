"use client";

import IconButton from "@atomic/atoms/IconButton/IconButton.component";
import Actionbar from "@atomic/organism/Actionbar/Actionbar.component";
import SpaceWrapper from "@atomic/organism/Wrapper/Wrapper.component";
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
import React, { Fragment, useMemo, useState } from "react";
import { useApolloClient, useMutation, useQuery } from "@apollo/client";

import styles from "./page.module.scss";
import Avatar from "@atomic/atoms/Avatar/Avatar.component";
import { GET_FILES, GET_IMAGES } from "@graphql/files.graphql";
import { useSpace } from "context/Space.context";
import { FilesQuery, ImagesQuery } from "@type/graphql";
import Icon from "@atomic/atoms/Icon/Icon.component";
import getDateDistance from "utils/date/getDateDistance";
import Modal from "@atomic/molecules/Modal/Modal.component";
import { useMediaQuery } from "hooks/interface/useMediaQuery";
import { FILE_TYPE_ICONS } from "data/icons";
import Docviewer from "@atomic/molecules/Docviewer/Docviewer.component";
import { TFile } from "@atomic/molecules/Post/partials/File";
import { DocsLoading, ImageLoading } from "./partials/Skeleton.component";
import { useRoom } from "context/Room.context";
import Menu from "@atomic/atoms/Menu/Menu.component";
import useShelf from "hooks/api/useShelf";
import { GET_ARCHIVES, UPDATE_SHELF } from "@graphql/archive.graphql";
import {
  notificationLoading,
  notificationUpdate,
} from "@atomic/atoms/Notification.component";

const Files = () => {
  const { id } = useSpace();
  const { slug: room } = useRoom();

  const { data: files, loading: filesLoading } = useQuery(GET_FILES, {
    variables: {
      input: {
        limit: 10,
        space: id,
        room,
      },
    },
  });
  const { data: images, loading: imagesLoading } = useQuery(GET_IMAGES, {
    variables: {
      input: {
        limit: 10,
        space: id,
        room,
      },
    },
  });

  const [display, setDisplay] = useState<"images" | "docs">("images");

  return (
    <SpaceWrapper>
      <Fragment>
        <Actionbar title="Files">
          <IconButton variant="outline" icon={faSearch} />
        </Actionbar>
        <div className={styles.wrapper}>
          <header className={styles.actions}>
            <span>
              {display === "docs"
                ? files?.listUserFiles.files.length
                : images?.listUserImages.images.length}{" "}
              Results
            </span>
            <menu className={styles.actions__menu}>
              <li className={display === "images" ? styles.active : ""}>
                <button onClick={() => setDisplay("images")}>Images</button>
              </li>
              <li className={display === "docs" ? styles.active : ""}>
                <button onClick={() => setDisplay("docs")}>Docs</button>
              </li>
            </menu>
            <button className={styles.actions__sort}>
              <Icon icon={faArrowDownArrowUp} size={15} /> Sort
            </button>
          </header>
          <Images
            show={display === "images"}
            images={images?.listUserImages?.images ?? []}
            loading={imagesLoading}
            spaceId={id}
          />
          <Docs
            show={display === "docs"}
            files={files?.listUserFiles?.files ?? []}
            loading={filesLoading}
          />
        </div>
      </Fragment>
    </SpaceWrapper>
  );
};

interface ImagesProps {
  images: ImagesQuery["listUserImages"]["images"];
  show: boolean;
  loading?: boolean;
  // addToShelf: (data: { files?: string[]; blogs?: string[] }) => void;
  spaceId?: string;
}
const Images = (props: ImagesProps) => {
  const { show, images, loading = false, spaceId = "" } = props;
  const [showImage, setShowImage] = useState(false);
  const [image, setImage] = useState("");
  const { data } = useQuery(GET_ARCHIVES, {
    variables: { spaceId },
    skip: !spaceId,
  });
  const client = useApolloClient();
  const addToShelf = useShelf();

  const folders = useMemo(() => {
    return data?.getAllSpaceArchives.length ? data.getAllSpaceArchives : [];
  }, [data?.getAllSpaceArchives]);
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
      await addToShelf({ files, archiveId, spaceId });
      await client.writeQuery({
        query: GET_ARCHIVES,
        variables: { spaceId },
        data: {
          getAllSpaceArchives:
            data?.getAllSpaceArchives.map((archive) =>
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
  const isMobile = useMediaQuery("sm");

  const onShowImage = (image: string) => {
    setImage(image);
    setShowImage(true);
  };

  return (
    <section
      style={{ display: show ? "grid" : "none" }}
      className={styles.images}
    >
      <Modal
        className={styles.images__preview}
        show={showImage}
        hideModal={() => setShowImage(false)}
      >
        <img src={image} alt="" />
      </Modal>
      {loading ? (
        <ImageLoading />
      ) : (
        images.map((item) => {
          const { _id, image, senderInfo, roomInfo, spaceInfo, createdAt } =
            item;
          const timestamp =
            createdAt && getDateDistance(+createdAt)?.replace("about ", "");
          return (
            <figure key={_id} className={styles.image}>
              <IconButton
                variant="white"
                icon={faInfo}
                className={styles.image__info}
                size={20}
                iconSize={14}
                title={spaceInfo?.name!}
              />
              <img
                onClick={() => onShowImage(image?.url!)}
                src={image?.url!}
                alt=""
              />
              <figcaption>
                <h6>{image?.fileName}</h6>
                <div
                  className={
                    styles[`image__caption--${isMobile ? "mobile" : "desktop"}`]
                  }
                >
                  <Avatar
                    src={senderInfo?.image}
                    size="1.6rem"
                    className="mr-10"
                  />
                  {/* {!isMobile && <p>{timestamp}</p>} */}
                  <span>
                    <Link href={""} className="mr-5">
                      <IconButton
                        variant="white"
                        icon={faCommentLines}
                        size={25}
                        iconSize={16}
                      />
                    </Link>

                    <Menu
                      items={
                        folders?.length
                          ? [
                              {
                                title: "Add to Shelf",
                                icon: faShelves,
                                submenu: folders.map((folder) => ({
                                  title: folder.archiveName,
                                  icon: faFolders,
                                  iconColor: folder.files?.includes(_id || "")
                                    ? "#fe5d1f"
                                    : "",
                                  handler: () =>
                                    handleAddToFolder({
                                      files: [_id!],
                                      archiveId: folder._id,
                                    }),
                                })),
                              },
                              { title: "Delete", icon: faTrash },
                            ]
                          : [{ title: "Delete", icon: faTrash }]
                      }
                    >
                      <IconButton icon={faEllipsisV} size={25} iconSize={16} />
                    </Menu>
                  </span>
                </div>
                <p className={styles.image__createDate}>{timestamp}</p>
              </figcaption>
            </figure>
          );
        })
      )}
    </section>
  );
};

interface FilesProps {
  files: FilesQuery["listUserFiles"]["files"];
  show: boolean;
  loading?: boolean;
}

const Docs = (props: FilesProps) => {
  const { show, files, loading = false } = props;
  const [showFile, setShowFile] = useState(false);
  const [file, setFile] = useState<TFile | null>(null);

  const onShowFile = (file: TFile) => {
    setFile(file);
    setShowFile(true);
  };

  const onHideFile = () => {
    setFile(null);
    setShowFile(false);
  };

  return (
    <Fragment>
      <Modal className={styles.modal} show={showFile} hideModal={onHideFile}>
        <Docviewer file={file} onHide={onHideFile} />
      </Modal>
      <ul style={{ display: show ? "block" : "none" }} className={styles.files}>
        {loading ? (
          <DocsLoading />
        ) : (
          files.map(({ file, createdAt }) => (
            <li
              key={file.name}
              className={styles.file}
              onClick={() => onShowFile(file)}
            >
              <Icon className={styles.file__icon}>
                {FILE_TYPE_ICONS["pdf"] ?? "unknown"}
              </Icon>
              <div className={styles.file__content}>
                <h6 className={styles.file__name}>{file.name}</h6>
                <div className={styles.file__info}>
                  <p>
                    8h ago<span>32 MB</span>
                  </p>
                  <span className={styles.file__actions}>
                    <Avatar
                      src={
                        "https://bigtopa-bucket.s3.amazonaws.com/blending/users/65ac7e596192856279e252a4/avatar"
                      }
                      size={20}
                    />
                    <Link href="" className="mr-5">
                      <IconButton
                        icon={faCommentLines}
                        size={25}
                        iconSize={20}
                      />
                    </Link>
                    <IconButton icon={faEllipsisV} size={25} iconSize={20} />
                  </span>
                </div>
              </div>
            </li>
          ))
        )}
      </ul>
    </Fragment>
  );
};

export default Files;
