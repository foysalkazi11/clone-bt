"use client";
import Modal from "@atomic/molecules/Modal/Modal.component";
import React, { Fragment, useState } from "react";
// import { faSharedShelf } from "@awesome.me/kit-9001a4104b/icons/kit/custom"; // this icon not found

import IconButton from "@atomic/ui/button/icon/IconButton.component";
import {
  faFolders,
  faPlus,
  IconDefinition,
} from "@fortawesome/pro-regular-svg-icons";
import { useSpace } from "context/Space.context";
import ArchiveForm from "@atomic/organism/Shelf/ShelfForm.organism";
import Menu from "@atomic/ui/button/menu/Menu.component";
import ShareShelf from "@atomic/organism/Shelf/ShareShelf.organism";
import { useMeetupContext } from "context/Meetup.context";
import { useParams } from "next/navigation";

const AddToArchive = () => {
  const { chat } = useParams();
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [showSharedForm, setShowSharedForm] = useState(false);
  const { scheduleMeetId } = useMeetupContext();

  return (
    <Fragment>
      <Modal
        width={"37.5000rem"}
        close={false}
        show={showCreateForm}
        hideModal={() => setShowCreateForm(false)}
      >
        <ArchiveForm hideModal={() => setShowCreateForm(false)} />
      </Modal>
      <Modal
        width="37.5000rem"
        close={false}
        show={showSharedForm}
        hideModal={() => setShowSharedForm(false)}
      >
        <ShareShelf hideModal={() => setShowSharedForm(false)} />
      </Modal>
      {chat ? (
        <IconButton
          icon={faPlus}
          variant="outline"
          onClick={() => setShowCreateForm(true)}
        />
      ) : (
        <Menu
          items={
            scheduleMeetId
              ? [
                  {
                    title: "Shared Shelf",
                    icon: faFolders as IconDefinition,
                    handler: () => setShowSharedForm(true),
                  },
                ]
              : [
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
                ]
          }
        >
          <IconButton icon={faPlus} variant="outline" />
        </Menu>
      )}
    </Fragment>
  );
};

export default AddToArchive;
