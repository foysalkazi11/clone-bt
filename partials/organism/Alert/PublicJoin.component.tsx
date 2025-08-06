import IconButton from "@atomic/ui/button/icon/IconButton.component";
import Modal, { ModalProps } from "@atomic/molecules/Modal/Modal.component";
import { faTimes } from "@fortawesome/pro-regular-svg-icons";
import React, { useState } from "react";
import styles from "./PublicJoin.module.scss";
import Spinner from "@atomic/atoms/Spinner/Spinner.component";

interface PublicJoinProps extends Partial<ModalProps> {
  title?: string;
  name?: string;
  type?: string;
  onSubmit: () => void;
  message?: string | React.ReactNode;
  loading?: boolean;
  isCloseModalAfterSubmit?: boolean;
}
const PublicJoin = (props: PublicJoinProps) => {
  const {
    title,
    name,
    type,
    onSubmit,
    hideModal,
    message,
    loading,
    isCloseModalAfterSubmit = true,
    ...modalProps
  } = props;

  const submitRequest = async () => {
    await onSubmit();
    if (isCloseModalAfterSubmit) {
      closeModal();
    }
  };

  const closeModal = () => {
    hideModal!();
  };
  return (
    <Modal
      width={400}
      height={200}
      className={styles.alert}
      hideModal={closeModal}
      {...modalProps}
    >
      <header className={styles.alert__header}>
        <h3>{title}</h3>
        <IconButton
          variant="secondary"
          size={30}
          icon={faTimes}
          onClick={closeModal}
        />
      </header>
      {message ? (
        <p className={styles.alert__message}>{message}</p>
      ) : (
        <p className={styles.alert__message}>
          You’re joining the <strong>{name}</strong> {type?.toLowerCase()}. The
          space admin will send you a welcome email.
        </p>
      )}
      <footer className={styles.alert__actions}>
        <button onClick={closeModal}>Cancel</button>
        <button disabled={loading} onClick={submitRequest}>
          <span className="flex  justify-center ">
            {loading ? "Joining..." : "Join Now"}
          </span>
        </button>
      </footer>
    </Modal>
  );
};

export default PublicJoin;
