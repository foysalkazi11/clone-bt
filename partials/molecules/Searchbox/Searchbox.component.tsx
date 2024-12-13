import React, { RefObject, useState } from "react";
import { faTimes, faSearch } from "@fortawesome/pro-light-svg-icons";
import IconButton from "@atomic/atoms/IconButton/IconButton.component";
import styles from "./Searchbox.module.scss";

export type SearchboxProps = React.ComponentPropsWithoutRef<"input"> & {
  onReset?: () => void;
  searchContainerClassName?: string;
  containerStyle?: React.CSSProperties;
};

const Searchbox = (props: SearchboxProps) => {
  const {
    value,
    onChange,
    onReset,
    searchContainerClassName = "",
    containerStyle = {},
    ...rest
  } = props;
  const [show, setShow] = useState(false);
  const inputRef: RefObject<HTMLInputElement> = React.useRef(null);

  const handleToggleInput = () => {
    if (!show) {
      setShow(true);
      inputRef?.current?.focus();
    } else {
      setShow(false);
      inputRef?.current?.blur();
      onReset && onReset();
    }
  };

  return (
    <>
      <div
        className={[
          styles["search-container"],
          show ? styles["show"] : "",
          searchContainerClassName,
        ].join(" ")}
        style={containerStyle}
      >
        <input
          placeholder="Search"
          type="text"
          className={styles.inputBox}
          value={value}
          onChange={onChange}
          ref={inputRef}
          {...rest}
        />
        {show && (
          <IconButton
            icon={faTimes}
            variant="outline"
            className={show ? "mr-10" : ""}
            onClick={handleToggleInput}
          />
        )}
      </div>
      {!show && (
        <div className={styles.searchIcon}>
          <IconButton
            icon={faSearch}
            variant="outline"
            className={"mr-10"}
            onClick={handleToggleInput}
          />
        </div>
      )}
    </>
  );
};

export default Searchbox;
