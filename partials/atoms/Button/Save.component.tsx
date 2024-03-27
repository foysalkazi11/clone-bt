import React from "react";
import styles from "./Save.module.scss";
import Spinner from "../Spinner/Spinner.component";

interface SaveButtonProps {
  loading?: boolean;
}
const SaveButton = (props: SaveButtonProps) => {
  const { loading = false } = props;
  return (
    <button type="submit" className={styles.save}>
      {loading ? <Spinner size={25} /> : "Save"}
    </button>
  );
};

export default SaveButton;
