import React, { useState } from "react";
import styles from "./UserSelect.module.scss";
import Icon from "@atomic/atoms/Icon/Icon.component";
import { faChevronDown } from "@fortawesome/pro-solid-svg-icons";
import Avatar from "@atomic/atoms/Avatar/Avatar.component";

interface Author {
  id: string;
  name: string;
}

interface AuthorSelectorProps {
  selectedAuthor: Author | null;
  onAuthorSelect: (author: Author) => void;
  authors: Author[];
  placeholder?: string;
}

export const AuthorSelector: React.FC<AuthorSelectorProps> = ({
  selectedAuthor,
  onAuthorSelect,
  authors,
  placeholder = "Select author",
}) => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleDropdown = () => setIsOpen(!isOpen);

  const handleSelect = (author: Author) => {
    onAuthorSelect(author);
    setIsOpen(false);
  };

  return (
    <fieldset className={styles.container}>
      <legend className={styles.legend}>Author</legend>
      <button
        className={styles.selector}
        onClick={toggleDropdown}
        type="button"
        aria-haspopup="listbox"
        aria-expanded={isOpen}
      >
        {selectedAuthor ? (
          <div className={styles.selectedAuthor}>
            <Avatar src="" size={25} />
            <span className={styles.name}>{selectedAuthor.name}</span>
          </div>
        ) : (
          <div className={styles.placeholderContainer}>
            <Avatar src="" size={25} />
            <span className={styles.placeholder}>{placeholder}</span>
          </div>
        )}
        <Icon
          icon={faChevronDown}
          size={16}
          className={`${styles.chevron} ${isOpen ? styles.chevronUp : ""}`}
        />
      </button>

      {isOpen && (
        <ul className={styles.dropdown} role="listbox">
          {authors.map((author) => (
            <li
              key={author.id}
              role="option"
              aria-selected={selectedAuthor?.id === author.id}
              className={styles.option}
              onClick={() => handleSelect(author)}
            >
              <Avatar src="" size={25} />
              <span className={styles.name}>{author.name}</span>
            </li>
          ))}
        </ul>
      )}
    </fieldset>
  );
};
