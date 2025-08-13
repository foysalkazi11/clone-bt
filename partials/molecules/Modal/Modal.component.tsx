"use client";
import { faTimes } from "@fortawesome/pro-solid-svg-icons";
import React, { Fragment } from "react";
import ReactDOM from "react-dom";

import styles from "./Modal.module.scss";
import IconButton from "@atomic/ui/button/icon/IconButton.component";

export interface ModalProps {
  /** To show modal */
  show?: boolean;
  /** To set modal height */
  height?: number | string;
  /** To set modal width */
  width?: number | string;
  /** To show overlay */
  overlay?: boolean;
  /** To customize overlay */
  overlayClass?: string;
  /** To show close button */
  close?: boolean;
  /** To customize close button */
  closeClass?: string;
  /** To set modal content */
  children?: React.ReactNode;
  /** Handler for closing modal */
  hideModal?: () => any;
  /** Custom classname for styling */
  className?: string;
  /** Custom style for modal */
  style?: React.CSSProperties;
}

const Modal: React.FC<ModalProps> = (props) => {
  const { show, children, ...modalProps } = props;
  if (!show || typeof window === "undefined") return null;
  const modalEl = window.document?.getElementById("modal-portal");
  if (!modalEl) return null;
  return ReactDOM.createPortal(
    <ModalBody {...modalProps}>{children}</ModalBody>,
    modalEl!,
  );
};

const ModalBody: React.FC<ModalProps> = (props) => {
  const {
    children,
    hideModal,
    height,
    width,
    overlay,
    overlayClass,
    className,
    style,
  } = props;
  return (
    <Fragment>
      {overlay && (
        <div
          className={`${styles.overlay} ${overlayClass || ""}`}
          onClick={hideModal}
        />
      )}
      <div
        className={`${styles.modal} ${className}`}
        style={{
          minHeight: typeof height === "number" ? `${height}px` : height,
          width: typeof width === "number" ? `${width}px` : width,
          ...style,
        }}
      >
        {children}
      </div>
    </Fragment>
  );
};
ModalBody.defaultProps = {
  overlay: true,
  close: true,
};

export default Modal;
