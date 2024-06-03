import { TFile } from "@atomic/molecules/Post/partials/File";
import React, { useState } from "react";
import { TModal } from "../Space/SpaceThread.types";

const useModal = () => {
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

export default useModal;
