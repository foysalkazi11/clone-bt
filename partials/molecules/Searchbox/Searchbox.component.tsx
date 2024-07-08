import React, { InputHTMLAttributes, RefObject, useState } from "react";
import { faTimes, faSearch } from "@fortawesome/pro-regular-svg-icons";
import IconButton from "@atomic/atoms/IconButton/IconButton.component";

import styles from "./Searchbox.module.scss";
import { debounce } from "../../../utils/debounce";

type SearchboxProps = React.ComponentPropsWithoutRef<"input"> & {
  onReset?: () => void;
  searchContainerClassName?: string;
};

const Searchbox = (props: SearchboxProps) => {
  const {
    value,
    onChange,
    onReset,
    searchContainerClassName = "",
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
    >
      <input
        placeholder="Search"
        type="text"
        className={styles.input}
        value={value}
        onChange={onChange}
        {...rest}
      />
      <IconButton
        icon={show ? faTimes : faSearch}
        variant="outline"
        className="mr-5"
        onClick={() => {
          if (!show && onReset) {
            onReset();
          }
          setShow(!show);
        }}
      />
    </div>
  );
};

export default Searchbox;
