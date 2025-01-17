"use client";
import Modal from "@atomic/molecules/Modal/Modal.component";
import React, { Fragment, useState } from "react";
// import { faFolderShortcut } from "@awesome.me/kit-9001a4104b/icons/kit/custom"; // this icon not found

import IconButton from "@atomic/atoms/IconButton/IconButton.component";
import {
  faFolders,
  faPlus,
  IconDefinition,
} from "@fortawesome/pro-regular-svg-icons";
import { useSpace } from "context/Space.context";
import ArchiveForm from "@atomic/organism/Shelf/ShelfForm.organism";
import Menu from "@atomic/atoms/Menu/Menu.component";
import ShareShelf from "@atomic/organism/Shelf/ShareShelf.organism";

const AddToArchive = () => {
  const { id } = useSpace();
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [showSharedForm, setShowSharedForm] = useState(false);
  return (
    <Fragment>
      <Modal
        width={"60rem"}
        close={false}
        show={showCreateForm}
        hideModal={() => setShowCreateForm(false)}
      >
        <ArchiveForm
          isEdit={false}
          spaceId={id}
          hideModal={() => setShowCreateForm(false)}
        />
      </Modal>
      <Modal
        width="60rem"
        close={false}
        show={showSharedForm}
        hideModal={() => setShowSharedForm(false)}
      >
        <ShareShelf
          isEdit={false}
          spaceId={id}
          hideModal={() => setShowSharedForm(false)}
        />
      </Modal>
      <Menu
        items={[
          {
            title: "New Shelf",
            icon: faFolders,
            handler: () => setShowCreateForm(true),
          },
          {
            title: "Shared Shelf",
            icon: faFolders as IconDefinition,
            handler: () => setShowSharedForm(true),
          },
        ]}
      >
        <IconButton icon={faPlus} variant="outline" />
      </Menu>
    </Fragment>
  );
};

export default AddToArchive;
