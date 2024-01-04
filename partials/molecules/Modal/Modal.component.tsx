import { faTimes } from "@fortawesome/pro-solid-svg-icons";
import React, { Fragment } from "react";
import ReactDOM from "react-dom";

import styles from "./Modal.module.scss";
import IconButton from "@atomic/atoms/IconButton/IconButton.component";

interface ModalProps {
  show?: boolean;
  title?: string;
  hideModal?: () => any;
  height?: number | string;
  width?: number | string;
  overlay?: boolean;
  overlayClass?: string;
  close?: boolean;
  closeClass?: string;
  children?: React.ReactNode;
}

const Modal: React.FC<ModalProps> = (props) => {
  const { show, children, ...modalProps } = props;
  if (!show || typeof window === "undefined") return null;
  const modalEl = window.document?.getElementById("modal-portal");
  return ReactDOM.createPortal(<ModalBody {...modalProps}>{children}</ModalBody>, modalEl!);
};

const ModalBody: React.FC<ModalProps> = (props) => {
  const { children, title, hideModal, height, width, overlay, overlayClass, close, closeClass } = props;
  return (
    <Fragment>
      {overlay && <div className={`${styles.overlay} ${overlayClass || ""}`} onClick={hideModal} />}
      <div
        className={styles.modal}
        style={{
          minHeight: typeof height === "number" ? `${height}px` : height,
          minWidth: typeof width === "number" ? `${width}px` : width,
        }}
      >
        {title && (
          <Fragment>
            {typeof title === "string" ? <h3 className={styles.modal__title}>{title}</h3> : title}
            <hr style={{ border: "1px solid #e7e7e7" }} />
          </Fragment>
        )}
        {children}
        {close && (
          <IconButton
            icon={faTimes}
            iconColor="#fff"
            size={30}
            variant="primary"
            className={`${styles.modal__close} ${closeClass}`}
            onClick={hideModal}
          />
        )}
      </div>
    </Fragment>
  );
};
ModalBody.defaultProps = {
  overlay: true,
  close: true,
};

export default Modal;
