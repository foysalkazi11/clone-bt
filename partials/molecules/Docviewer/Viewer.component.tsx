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

import Audio from "./partials/Audio";
import Video from "./partials/Video";
import Unsupported from "./partials/Unsupported";
import Document from "./partials/Document";
import Image from "./partials/Image";

type ViewerProps = ReturnType<typeof useModal>;
const Viewer = (props: ViewerProps) => {
  const { content, show, onHide } = props;
  if (!content.file || content.file == null) return;

  return (
    <Modal className={styles.viewer} show={show} hideModal={onHide}>
      <header className={styles.viewer__header}>
        <IconButton icon={faTimes} variant="outline" onClick={onHide} />
        <h3>
          <Icon size={32} className="mr-10">
            {FILE_TYPE_ICONS[content?.file!.type] ?? "unknown"}
          </Icon>
          {content?.file!.name}
        </h3>
        <span>
          <IconButton
            style={{ marginRight: "0.5rem" }}
            iconSize={20}
            icon={faBarsStaggered}
            onClick={() => {
              navigator.share({
                text: content?.file!.url,
              });
            }}
          />
          <Link href={content?.file!.url} download>
            <IconButton icon={faArrowDownToLine} iconSize={20} />
          </Link>
          <IconButton icon={faEllipsisV} iconSize={20} />
        </span>
      </header>
      <div className={styles.viewer__body}>
        <Frame {...content} />
      </div>
    </Modal>
  );
};

export default Viewer;

const Frame = (props: ViewerProps["content"]) => {
  const { file, image } = props;
  if (!file) return;

  const type = useMemo(() => {
    const fileExtension = getFileExtension(file.url);
    if (fileExtension === "mp4") {
      return "video";
    } else if (fileExtension === "mp3") {
      return "audio";
    } else {
      return "document";
    }
  }, [file.url]);

  if (type === "video" && file) return <Video file={file} />;
  else if (type === "audio" && file) return <Audio file={file} />;
  else if (type === "document" && file) return <Document file={file} />;
  else if (image) return <Image image={"/background/background.jpg"} alt="" />;
  else return <Unsupported />;
};

export const useModal = () => {
  const [modal, setModal] = useState(false);
  const [file, setFile] = useState<TFile | null>(null);
  const [image, setImage] = useState("");

  const showModal = ({ image = "", file = null }: TModal) => {
    setModal(true);
    setImage(image);
    setFile(file);
  };

  /** To hide modal on clicking outside or clicking on the close button */
  const hideModal = () => {
    setModal(false);
    setFile(null);
    setImage("");
  };

  return {
    content: { file, image },
    show: modal,
    onShow: showModal,
    onHide: hideModal,
  };
};
