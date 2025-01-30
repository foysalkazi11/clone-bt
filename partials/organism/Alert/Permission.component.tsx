import IconButton from "@atomic/atoms/IconButton/IconButton.component";
import Modal, { ModalProps } from "@atomic/molecules/Modal/Modal.component";
import {
  faTimes,
  faWebcam,
  IconDefinition,
} from "@fortawesome/pro-regular-svg-icons";
import React, { useState } from "react";
import styles from "./Permission.module.scss";
import Icon from "@atomic/atoms/Icon/Icon.component";

interface PermissionProps extends Partial<ModalProps> {
  title?: string;
  message?: string;
  icon?: IconDefinition;
  //   name?: string;
  //   type?: string;
  onSubmit: () => void;
}
const Permission = (props: PermissionProps) => {
  const {
    title,
    message,
    icon = faWebcam,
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
  return (
    <Modal
      //   width={400}
      //   height={200}
      className={styles.alert}
      hideModal={closeModal}
      {...modalProps}
    >
      <header className={styles.alert__header}>
        <Icon color="primary" icon={icon} size={21} />
        <div className={styles.alert__header__middle}>
          <h3>{title}</h3>
          <p className={styles.alert__message}>{message}</p>
        </div>

        <IconButton
          variant="fade"
          size={24}
          icon={faTimes}
          onClick={closeModal}
        />
      </header>
      {/* 
      <footer className={styles.alert__actions}>
        <button onClick={closeModal}>Cancel</button>
        <button onClick={submitRequest}>Join Now</button>
      </footer> */}
    </Modal>
  );
};

export default Permission;
