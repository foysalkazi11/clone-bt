import React from "react";
import styles from "./Save.module.scss";
import Spinner from "../Spinner/Spinner.component";

interface SaveButtonProps {
  loading?: boolean;
  butText?: string;
}
const SaveButton = (props: SaveButtonProps) => {
  const { loading = false, butText = "Save" } = props;
  return (
    <button type="submit" className={styles.save}>
      {loading ? <Spinner size={25} /> : butText}
    </button>
  );
};

export default SaveButton;
