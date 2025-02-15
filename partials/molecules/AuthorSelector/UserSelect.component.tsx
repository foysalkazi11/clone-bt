import React, { useState } from "react";
import styles from "./UserSelect.module.scss";
import Icon from "@atomic/atoms/Icon/Icon.component";
import { faChevronDown } from "@fortawesome/pro-solid-svg-icons";
import Avatar from "@atomic/atoms/Avatar/Avatar.component";
import { GetAllUsersQuery } from "@type/graphql";
import getUserName from "utils/string/userName";
import { getAvatarPath } from "configs/images";
import { useTenant } from "context/Tenant.context";

type Author = GetAllUsersQuery["getAllMembersOfASpace"]["users"][number];
type User = { id: string; name: string };
interface AuthorSelectorProps {
  selectedAuthor: User | null;
  onAuthorSelect: (author: User) => void;
  authors: Author[];
  placeholder?: string;
}

export const AuthorSelector: React.FC<AuthorSelectorProps> = ({
  selectedAuthor,
  onAuthorSelect,
  authors,
  placeholder = "Select author",
}) => {
  const { slug } = useTenant();
  const [isOpen, setIsOpen] = useState(false);

  const toggleDropdown = () => setIsOpen(!isOpen);

  const handleSelect = (author: Author) => {
    onAuthorSelect({ id: author.member._id, name: getUserName(author.member) });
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
            <Avatar
              src={getAvatarPath(slug, selectedAuthor.id, {
                version: false,
                domain: true,
              })}
              size={25}
            />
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
              key={author.member._id}
              role="option"
              aria-selected={selectedAuthor?.id === author.member._id}
              className={styles.option}
              onClick={() => handleSelect(author)}
            >
              <Avatar
                src={getAvatarPath(slug, author.member._id, {
                  version: false,
                  domain: true,
                })}
                size={25}
              />
              <span className={styles.name}>{getUserName(author.member)}</span>
            </li>
          ))}
        </ul>
      )}
    </fieldset>
  );
};
