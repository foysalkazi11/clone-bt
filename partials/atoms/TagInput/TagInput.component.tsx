import React, { useState, useRef, useEffect } from "react";
import styles from "./TagInput.module.scss";
import IconButton from "@atomic/atoms/IconButton/IconButton.component";
import { faPlus } from "@fortawesome/pro-solid-svg-icons";

interface TagInputProps {
  onAdd: (value: string) => void;
  placeholder?: string;
  className?: string;
}

const TagInput: React.FC<TagInputProps> = ({
  onAdd,
  placeholder = "Add tag...",
  className = "",
}) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [value, setValue] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isExpanded && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isExpanded]);

  const handleClick = () => {
    setIsExpanded(true);
  };

  const handleBlur = () => {
    if (value.trim()) {
      onAdd(value.trim());
      setValue("");
    }
    setIsExpanded(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && value.trim()) {
      e.preventDefault();
      onAdd(value.trim());
      setValue("");
      setIsExpanded(false);
    } else if (e.key === "Escape") {
      e.preventDefault();
      setValue("");
      setIsExpanded(false);
    }
  };

  return (
    <div
      className={`${styles.tagInput} ${isExpanded ? styles.tagInput__expanded : ""} ${className}`}
      onClick={handleClick}
    >
      {isExpanded ? (
        <input
          ref={inputRef}
          type="text"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          onKeyDown={handleKeyDown}
          onBlur={handleBlur}
          placeholder={placeholder}
          className={styles.tagInput__field}
        />
      ) : (
        <div className={styles.tagInput__placeholder}>
          <IconButton icon={faPlus} size={16} variant="primary" iconSize={12} />
          <span>{placeholder}</span>
        </div>
      )}
    </div>
  );
};

export default TagInput;
