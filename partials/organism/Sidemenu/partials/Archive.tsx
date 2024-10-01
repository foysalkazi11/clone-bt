"use client";
import Modal from "@atomic/molecules/Modal/Modal.component";
import React, { Fragment, useState } from "react";
import IconButton from "@atomic/atoms/IconButton/IconButton.component";
import { faPlus } from "@fortawesome/pro-regular-svg-icons";
import { useSpace } from "context/Space.context";
import ArchiveForm from "@atomic/organism/Shelf/ShelfForm.organism";

const AddToArchive = () => {
  const { id } = useSpace();
  const [modal, setModal] = useState(false);

  return (
    <Fragment>
      <Modal
        width={"60rem"}
        close={false}
        show={modal}
        hideModal={() => setModal(false)}
      >
        <ArchiveForm
          isEdit={false}
          spaceId={id}
          hideModal={() => setModal(false)}
        />
      </Modal>
      <IconButton
        icon={faPlus}
        variant="outline"
        onClick={() => setModal(true)}
      />
    </Fragment>
  );
};

export default AddToArchive;
