import IconButton from "@atomic/atoms/IconButton/IconButton.component";
import Modal, { ModalProps } from "@atomic/molecules/Modal/Modal.component";
import { faTimes } from "@fortawesome/pro-regular-svg-icons";
import React, { useState } from "react";
import styles from "./RequestStatus.module.scss";
import { InviteStatusType } from "@type/graphql";
import { faCircleExclamation } from "@fortawesome/pro-solid-svg-icons";
import Icon from "@atomic/atoms/Icon/Icon.component";

interface RequestStatusProps extends Partial<ModalProps> {
  title?: string;
  name?: string;
  type?: string;
  accessStatus?: InviteStatusType | null;
  onSubmit: () => void;
}
const RequestStatus = (props: RequestStatusProps) => {
  const {
    title,
    name,
    type,
    accessStatus,
    onSubmit,
    hideModal,
    ...modalProps
  } = props;

  const submitRequest = async () => {
    await onSubmit();
    closeModal();
  };

  const closeModal = () => {
    hideModal!();
  };
  if (
    !(
      accessStatus === InviteStatusType.Pending ||
      accessStatus === InviteStatusType.Rejected
    )
  )
    return null;
  return (
    <Modal
      width={400}
      height={200}
      className={styles.alert}
      hideModal={closeModal}
      {...modalProps}
    >
      <header className={styles.alert__header}>
        <h3>
          <Icon
            className="mr-1"
            size={20}
            icon={faCircleExclamation}
            color={Colors[accessStatus]}
          />
          Access {accessStatus?.toLowerCase()}
        </h3>
        <IconButton
          variant="secondary"
          size={30}
          icon={faTimes}
          onClick={closeModal}
        />
      </header>
      <p className={styles.alert__message}>
        Your access to the <strong>{name}</strong> {type?.toLowerCase()} is{" "}
        {accessStatus?.toLowerCase()} approval. You can message space admin on
        status.
      </p>
      <footer className={styles.alert__actions}>
        <button onClick={submitRequest}>Message</button>
      </footer>
    </Modal>
  );
};

const Colors = {
  [InviteStatusType.Pending]: "#FFCA1D",
  [InviteStatusType.Rejected]: "#EC5E5E",
};

export default RequestStatus;
