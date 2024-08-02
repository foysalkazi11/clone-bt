import React, { InputHTMLAttributes, RefObject, useState } from "react";
import { faTimes, faSearch } from "@fortawesome/pro-light-svg-icons";
import IconButton from "@atomic/atoms/IconButton/IconButton.component";

import styles from "./Searchbox.module.scss";
import useDebounce from "hooks/useDebounce";

type SearchboxProps = React.ComponentPropsWithoutRef<"input"> & {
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

  return (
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
        {...rest}
      />
      <IconButton
        icon={show ? faTimes : faSearch}
        variant="outline"
        // className="mr-5"
        onClick={() => {
          if (onReset) {
            onReset();
          }
          setShow(!show);
        }}
      />
    </div>
  );
};

export default Searchbox;
