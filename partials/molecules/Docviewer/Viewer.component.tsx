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

type ViewerProps = ReturnType<typeof useModal>;
export type Content = ContentsQuery["listUserFileBundle"]["mediaData"][number];
export type ContentMedia = Content["media"];

const Viewer = (props: ViewerProps) => {
  const { content, show, onHide } = props;
  if (!content?.media) return;
  const { name, type = "unknown", url } = content.media;

  console.log(content);

  return (
    <Modal className={styles.viewer} show={show} hideModal={onHide}>
      <header className={styles.viewer__header}>
        <IconButton icon={faTimes} variant="outline" onClick={onHide} />
        <h3>
          <Icon size={32} className="mr-10">
            {FILE_TYPE_ICONS[type!]}
          </Icon>
          {name}
        </h3>
        <span>
          <IconButton
            style={{ marginRight: "0.5rem" }}
            iconSize={20}
            icon={faBarsStaggered}
            onClick={() => {
              navigator.share({
                text: url || "",
              });
            }}
          />
          <Link href={url || ""} download>
            <IconButton icon={faArrowDownToLine} iconSize={20} />
          </Link>
          <IconButton icon={faEllipsisV} iconSize={20} />
        </span>
      </header>
      <div className={styles.viewer__body}>
        <Frame {...content.media} />
      </div>
    </Modal>
  );
};

export default Viewer;

const Frame = (props: ContentMedia) => {
  const { mediaType } = props;

  if (mediaType === MediaTypeEnum.Video) return <Video {...props} />;
  else if (mediaType === MediaTypeEnum.Image)
    return <Image image={"/background/background.jpg"} alt="" />;
  else if (mediaType === MediaTypeEnum.Link) return <ExternalLink {...props} />;
  else if (mediaType === MediaTypeEnum.File) return <Document {...props} />;
  else return <Unsupported />;
};

export const useModal = () => {
  const [modal, setModal] = useState(false);
  const [content, setContent] = useState<Content | null>(null);

  const showModal = (content: Content) => {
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
