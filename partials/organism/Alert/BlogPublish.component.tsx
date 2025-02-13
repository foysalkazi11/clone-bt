import IconButton from "@atomic/atoms/IconButton/IconButton.component";
import Modal, { ModalProps } from "@atomic/molecules/Modal/Modal.component";
import { faTimes } from "@fortawesome/pro-regular-svg-icons";
import React, { useState } from "react";
import styles from "./RequestAccess.module.scss";

interface BlogPublishProps extends Partial<ModalProps> {
  name?: string;
  type?: string;
  onSubmit: (notes: string) => void;
}
const BlogPublish = (props: BlogPublishProps) => {
  const { name, type, onSubmit, hideModal, ...modalProps } = props;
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
        <h3>Publishing Submission</h3>
        <IconButton
          variant="secondary"
          size={30}
          icon={faTimes}
          onClick={closeModal}
        />
      </header>
      <p className={styles.alert__message}>
        Your Space Hub blog publishing request has been approved. Publishing
        pending.
      </p>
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

export default BlogPublish;
