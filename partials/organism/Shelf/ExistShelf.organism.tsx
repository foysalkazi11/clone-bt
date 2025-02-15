import IconButton from "@atomic/atoms/IconButton/IconButton.component";
import Modal, { ModalProps } from "@atomic/molecules/Modal/Modal.component";
import { faTimes } from "@fortawesome/pro-regular-svg-icons";
import React, { useState } from "react";
import styles from "./Confirm.module.scss";
import { faExclamationCircle } from "@fortawesome/pro-solid-svg-icons";
import Icon from "@atomic/atoms/Icon/Icon.component";

interface ConfirmActionProps extends Partial<ModalProps> {
  title?: string;
  name?: string;
  type?: string;
  label?: string;
  onConfirm: () => void;
}
const ConfirmAction = (props: ConfirmActionProps) => {
  const { label, onConfirm, hideModal, ...modalProps } = props;

  const confirmRequest = async () => {
    await onConfirm();
    closeModal();
  };

  const closeModal = () => {
    hideModal!();
  };
  return (
    <Modal
      width={300}
      height={150}
      className={styles.alert}
      hideModal={closeModal}
      {...modalProps}
    >
      <div className={styles.alert__wrapper}>
        <Icon
          icon={faExclamationCircle}
          color="var(--color-rejected)"
          size={40}
        />
        <aside>
          <header className={styles.alert__header}>
            <h3>Confirm Action</h3>
          </header>
          <p className={styles.alert__message}>
            Are you sure you want to delete this item?
          </p>
          <footer className={styles.alert__actions}>
            <button onClick={confirmRequest}>{label}</button>
            <button onClick={closeModal}>Cancel</button>
          </footer>
        </aside>
      </div>
    </Modal>
  );
};

export default ConfirmAction;
