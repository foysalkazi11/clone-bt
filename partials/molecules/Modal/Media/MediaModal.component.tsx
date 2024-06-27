import Docviewer from "@atomic/molecules/Docviewer/Docviewer.component";
import React, { useState } from "react";
import Modal from "../Modal.component";
import { TFile } from "@atomic/molecules/Post/partials/File";
import { TModal } from "@atomic/organism/Threads/Space/SpaceThread.types";

import styles from "./MediaModal.module.scss";

const MediaModal = (props: ReturnType<typeof useModal>) => {
  const { content, show, onHide } = props;

  return (
    <Modal className={styles.modal} show={show} hideModal={onHide}>
      {content.image ? (
        <img src={content.image} alt="" className={styles.modal__image} />
      ) : (
        <Docviewer file={content.file} onHide={onHide} />
      )}
    </Modal>
  );
};

export default MediaModal;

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
