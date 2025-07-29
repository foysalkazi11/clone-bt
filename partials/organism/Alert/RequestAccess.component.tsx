import IconButton from "@atomic/ui/button/icon/IconButton.component";
import Modal, { ModalProps } from "@atomic/molecules/Modal/Modal.component";
import { faTimes } from "@fortawesome/pro-regular-svg-icons";
import React, { useState } from "react";
import styles from "./RequestAccess.module.scss";

interface RequestAccessProps extends Partial<ModalProps> {
  name?: string;
  type?: string;
  onSubmit: (notes: string) => void;
  message?: string | React.ReactNode;
}
const RequestAccess = (props: RequestAccessProps) => {
  const {
    name,
    type,
    onSubmit,
    hideModal,
    message = "",
    ...modalProps
  } = props;
  const [notes, setNotes] = useState("");

  const submitRequest = () => {
    onSubmit(notes);
    closeModal();
  };

  const closeModal = () => {
    setNotes("");
    hideModal!();
  };

  return (
    <Modal
      width={400}
      height={280}
      className={styles.alert}
      hideModal={closeModal}
      {...modalProps}
    >
      <header className={styles.alert__header}>
        <h3>Request Access</h3>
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
          You’re requesting access to the <strong>{name}</strong>{" "}
          {type?.toLowerCase()}. The admin will respond soon.
        </p>
      )}
      <textarea
        placeholder="Note"
        className={styles.alert__note}
        value={notes}
        onChange={(e) => setNotes(e.target.value)}
      />
      <footer className={styles.alert__actions}>
        <button onClick={closeModal}>Cancel</button>
        <button onClick={submitRequest}>Send Request</button>
      </footer>
    </Modal>
  );
};

export default RequestAccess;
