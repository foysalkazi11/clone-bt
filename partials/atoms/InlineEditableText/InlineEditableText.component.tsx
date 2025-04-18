import React, { useState, useRef, useEffect } from "react";
import styles from "./InlineEditableText.module.scss";

interface InlineEditableTextProps {
  value: string;
  onChange: (value: string) => void;
  onSave?: () => void;
  onCancel?: () => void;
  placeholder?: string;
  multiline?: boolean;
  className?: string;
  readOnly?: boolean;
}

const InlineEditableText: React.FC<InlineEditableTextProps> = ({
  value,
  onChange,
  onSave,
  onCancel,
  placeholder = "Click to edit",
  multiline = false,
  className = "",
  readOnly = false,
}) => {
  const [isFocused, setIsFocused] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const inputRef = useRef<HTMLInputElement | HTMLTextAreaElement>(null);

  useEffect(() => {
    if (isFocused && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isFocused]);

  const handleClick = () => {
    if (!readOnly) {
      setIsFocused(true);
    }
  };

  const handleBlur = () => {
    setIsFocused(false);
    if (onSave) {
      onSave();
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !multiline) {
      e.preventDefault();
      handleBlur();
    } else if (e.key === "Escape") {
      e.preventDefault();
      if (onCancel) {
        onCancel();
      }
      handleBlur();
    }
  };

  const InputComponent = multiline ? "textarea" : "input";
  const inputProps = {
    ref: inputRef as any,
    value,
    onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
      onChange(e.target.value),
    onBlur: handleBlur,
    onKeyDown: handleKeyDown,
    placeholder,
    readOnly,
    className: `${styles.inlineEditableText__input} ${className}`,
  };

  return (
    <div
      className={`${styles.inlineEditableText} ${isHovered ? styles.inlineEditableText__hovered : ""} ${isFocused ? styles.inlineEditableText__focused : ""}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={handleClick}
    >
      <InputComponent {...inputProps} />
    </div>
  );
};

export default InlineEditableText;
