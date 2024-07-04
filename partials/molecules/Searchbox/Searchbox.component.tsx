import { faSearch, faTimes } from "@fortawesome/pro-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import React, { InputHTMLAttributes, RefObject, useState } from "react";
import styles from "./Searchbox.module.scss";
import IconButton from "@atomic/atoms/IconButton/IconButton.component";

interface SearchboxProps
  extends React.DetailedHTMLProps<
    InputHTMLAttributes<HTMLInputElement>,
    HTMLDivElement
  > {
  parentRef: RefObject<HTMLDivElement>;
  onReset: () => void;
}

const Searchbox = (props: SearchboxProps) => {
  const { value, onChange } = props;
  const [show, setShow] = useState(false);

  return (
    <div className={styles.search}>
      <div
        className={[
          styles["search-container"],
          show ? styles["show"] : "",
        ].join(" ")}
      >
        <input
          placeholder="Search"
          type="text"
          className={styles.input}
          value={value}
          onChange={onChange}
        />
        <IconButton
          icon={show ? faTimes : faSearch}
          variant="outline"
          className="mr-5"
          onClick={() => setShow(!show)}
        />
      </div>
    </div>
  );
};

export default Searchbox;
