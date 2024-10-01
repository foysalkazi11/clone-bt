import React, { LabelHTMLAttributes, useState } from "react";
import styles from "./Upload.module.scss";

interface UploadProps {
  className?: string;
  dragClass?: string;
  onUpload: (files: FileList) => void;
  children: (isDragging: boolean) => React.ReactNode;
}

const Upload = (props: UploadProps) => {
  const { children, onUpload, ...labelProps } = props;
  const [isDragging, setIsDragging] = useState(false);

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(true);
    e.dataTransfer.dropEffect = "move";
  };

  const handleDragEnter = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
    onUpload(e.dataTransfer.files);
  };

  return (
    <label
      className={`${styles.field} ${props.className ?? ""} ${isDragging ? props.dragClass : ""}`}
      {...labelProps}
      onDragOver={handleDragOver}
      onDragEnter={handleDragEnter}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
    >
      {children(isDragging)}
      <input
        className={styles.input}
        type="file"
        onChange={(e) => onUpload(e.target.files!)}
      />
    </label>
  );
};

export default Upload;
